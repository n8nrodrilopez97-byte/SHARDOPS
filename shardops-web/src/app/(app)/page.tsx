import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { Dashboard } from "@/components/dashboard"
import { SupabaseSetupNotice } from "@/components/supabase-setup-notice"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import type { Profile, Project } from "@/lib/types"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "SHARDOPS - Dashboard",
  description: "Panel principal de gestión de servidor MU Online",
}

export default async function HomePage() {
  if (!isSupabaseConfigured()) {
    return (
      <section>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          SHARDOPS Dashboard
        </h1>
        <p className="text-muted-foreground mb-8">
          Configura la conexión con Supabase para habilitar el acceso y la gestión de proyectos.
        </p>
        <SupabaseSetupNotice />
      </section>
    )
  }

  const supabase = createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const { data: profileData } = await supabase
    .from("profiles")
    .select("id, display_name, created_at, updated_at")
    .eq("id", user.id)
    .maybeSingle()

  const profile = (profileData as Profile | null) ?? null

  const { data: projectsData, error: projectsError } = await supabase
    .from("projects")
    .select("id, owner_id, name, slug, game, description, status, created_at, updated_at")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false })

  const projects = (projectsData as Project[] | null) ?? []
  const displayName = profile?.display_name || user.email?.split("@")[0] || "usuario"

  return (
    <section>
      <h1 className="text-3xl font-bold text-foreground mb-2">
        SHARDOPS Dashboard
      </h1>
      <p className="text-muted-foreground mb-8">
        Bienvenido, {displayName}. Gestiona tu proyecto MU Online; los módulos de
        Readiness, tareas y Copilot se integrarán en fases posteriores.
      </p>
      <Dashboard projects={projects} loadError={projectsError?.message ?? null} />
    </section>
  )
}
