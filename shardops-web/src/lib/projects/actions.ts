"use server"

import { revalidatePath } from "next/cache"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { GAME_MU_ONLINE, type ProjectStatus } from "@/lib/types"
import {
  createProjectSchema,
  deleteProjectSchema,
  updateProjectSchema,
  type ActionResult,
} from "./schema"

function buildBaseSlug(name: string): string {
  const slug = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "")

  return slug || "proyecto"
}

function firstValidationError(issues: { message: string }[]): ActionResult {
  return { ok: false, message: issues[0]?.message ?? "Los datos enviados no son válidos." }
}

function mapSupabaseError(error: { code?: string; message?: string }): ActionResult {
  switch (error.code) {
    case "23505":
      return { ok: false, message: "Ya existe un proyecto con ese identificador." }
    case "23514":
      return { ok: false, message: "Los datos del proyecto no cumplen las restricciones." }
    case "42501":
      return { ok: false, message: "No tienes permiso para realizar esta operación." }
    case "42P01":
      return { ok: false, message: "Falta aplicar las migraciones de Supabase." }
    default:
      return { ok: false, message: "No se pudo guardar el proyecto. Inténtalo de nuevo." }
  }
}

export async function createProject(formData: FormData): Promise<ActionResult> {
  const parsed = createProjectSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
  })

  if (!parsed.success) {
    return firstValidationError(parsed.error.issues)
  }

  const supabase = createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: false, message: "Tu sesión ha expirado. Inicia sesión nuevamente." }
  }

  // Límite del MVP: un proyecto por cuenta. El esquema permite múltiples en el futuro.
  const { count, error: countError } = await supabase
    .from("projects")
    .select("id", { count: "exact", head: true })
    .eq("owner_id", user.id)

  if (countError) {
    return mapSupabaseError(countError)
  }

  if ((count ?? 0) >= 1) {
    return {
      ok: false,
      message: "El MVP permite un solo proyecto por cuenta. Edita tu proyecto existente.",
    }
  }

  const baseSlug = buildBaseSlug(parsed.data.name)

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const slug = attempt === 0 ? baseSlug : `${baseSlug}-${attempt + 1}`
    const { error } = await supabase.from("projects").insert({
      owner_id: user.id,
      name: parsed.data.name,
      slug,
      game: GAME_MU_ONLINE,
      description: parsed.data.description,
      status: "ideacion",
    })

    if (!error) {
      revalidatePath("/")
      return { ok: true, message: "Proyecto MU Online creado correctamente." }
    }

    if (error.code !== "23505") {
      console.error("Error al crear proyecto:", error.message)
      return mapSupabaseError(error)
    }
  }

  return { ok: false, message: "No se pudo generar un identificador único para el proyecto." }
}

export async function updateProject(formData: FormData): Promise<ActionResult> {
  const parsed = updateProjectSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    status: String(formData.get("status") ?? ""),
  })

  if (!parsed.success) {
    return firstValidationError(parsed.error.issues)
  }

  const supabase = createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: false, message: "Tu sesión ha expirado. Inicia sesión nuevamente." }
  }

  const { data, error } = await supabase
    .from("projects")
    .update({
      name: parsed.data.name,
      description: parsed.data.description,
      status: parsed.data.status as ProjectStatus,
    })
    .eq("id", parsed.data.id)
    .eq("owner_id", user.id)
    .select("id")
    .maybeSingle()

  if (error) {
    console.error("Error al actualizar proyecto:", error.message)
    return mapSupabaseError(error)
  }

  if (!data) {
    return { ok: false, message: "Proyecto no encontrado o sin permisos para modificarlo." }
  }

  revalidatePath("/")
  return { ok: true, message: "Cambios guardados correctamente." }
}

export async function deleteProject(formData: FormData): Promise<ActionResult> {
  const parsed = deleteProjectSchema.safeParse({
    id: String(formData.get("id") ?? ""),
  })

  if (!parsed.success) {
    return firstValidationError(parsed.error.issues)
  }

  const supabase = createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { ok: false, message: "Tu sesión ha expirado. Inicia sesión nuevamente." }
  }

  const { data, error } = await supabase
    .from("projects")
    .delete()
    .eq("id", parsed.data.id)
    .eq("owner_id", user.id)
    .select("id")
    .maybeSingle()

  if (error) {
    console.error("Error al eliminar proyecto:", error.message)
    return mapSupabaseError(error)
  }

  if (!data) {
    return { ok: false, message: "Proyecto no encontrado o sin permisos para eliminarlo." }
  }

  revalidatePath("/")
  return { ok: true, message: "Proyecto eliminado correctamente." }
}
