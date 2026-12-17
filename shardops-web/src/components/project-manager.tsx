"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Calendar, Gamepad2, Loader2, Pencil, Plus, Save, Trash2 } from "lucide-react"
import { createProject, deleteProject, updateProject } from "@/lib/projects/actions"
import type { ActionResult } from "@/lib/projects/schema"
import {
  GAME_MU_ONLINE,
  PROJECT_STATUSES,
  PROJECT_STATUS_LABELS,
  type Project,
  type ProjectStatus,
} from "@/lib/types"

type Feedback = { type: "ok" | "error"; text: string } | null

function formatDate(value: string): string {
  return new Date(value).toLocaleString("es-ES", { dateStyle: "medium", timeStyle: "short" })
}

export function ProjectManager({
  projects,
  loadError,
}: {
  projects: Project[]
  loadError: string | null
}) {
  if (loadError) {
    return (
      <div className="rounded-2xl border border-error/40 bg-error/10 p-6">
        <h2 className="text-lg font-semibold text-error">No se pudieron cargar tus proyectos</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Verifica la conexión con Supabase y que la migración SQL inicial esté aplicada.
        </p>
      </div>
    )
  }

  const project = projects[0]

  if (!project) {
    return <CreateProjectCard />
  }

  return <ProjectDetailCard key={project.id} project={project} />
}

function CreateProjectCard() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFeedback(null)
    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.set("name", name)
      formData.set("description", description)
      const result: ActionResult = await createProject(formData)

      if (!result.ok) {
        setFeedback({ type: "error", text: result.message })
        return
      }

      setFeedback({ type: "ok", text: result.message })
      setName("")
      setDescription("")
      router.refresh()
    } catch {
      setFeedback({ type: "error", text: "No se pudo conectar con el servidor. Inténtalo de nuevo." })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center gap-3">
        <Gamepad2 className="h-6 w-6 text-primary" />
        <div>
          <h2 className="text-lg font-semibold text-foreground">Mi Proyecto MU Online</h2>
          <p className="text-sm text-muted-foreground">
            Aún no tienes un proyecto creado. El MVP permite un proyecto por cuenta.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div>
          <label htmlFor="project-name" className="mb-1 block text-sm font-medium text-foreground">
            Nombre del proyecto
          </label>
          <input
            id="project-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            disabled={submitting}
            maxLength={120}
            placeholder="Ej. Servidor MU Élite"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground disabled:opacity-60"
            required
          />
        </div>

        <div>
          <label htmlFor="project-description" className="mb-1 block text-sm font-medium text-foreground">
            Descripción (opcional)
          </label>
          <textarea
            id="project-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            disabled={submitting}
            maxLength={2000}
            rows={3}
            placeholder="Describe brevemente tu proyecto MU Online"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground disabled:opacity-60"
          />
        </div>

        {feedback && (
          <p
            role={feedback.type === "error" ? "alert" : "status"}
            className={`rounded-lg border px-3 py-2 text-sm ${
              feedback.type === "error"
                ? "border-error/40 bg-error/10 text-error"
                : "border-secondary/40 bg-secondary/10 text-secondary"
            }`}
          >
            {feedback.text}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          {submitting ? "Creando proyecto..." : "Crear proyecto MU Online"}
        </button>
      </form>
    </div>
  )
}

function ProjectDetailCard({ project }: { project: Project }) {
  const router = useRouter()
  const [name, setName] = useState(project.name)
  const [description, setDescription] = useState(project.description)
  const [status, setStatus] = useState<ProjectStatus>(project.status)
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const busy = saving || deleting

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFeedback(null)
    setSaving(true)
    try {
      const formData = new FormData()
      formData.set("id", project.id)
      formData.set("name", name)
      formData.set("description", description)
      formData.set("status", status)
      const result: ActionResult = await updateProject(formData)

      if (!result.ok) {
        setFeedback({ type: "error", text: result.message })
        return
      }

      setFeedback({ type: "ok", text: result.message })
      router.refresh()
    } catch {
      setFeedback({ type: "error", text: "No se pudo conectar con el servidor. Inténtalo de nuevo." })
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!window.confirm("¿Eliminar este proyecto? Esta acción no se puede deshacer.")) {
      return
    }

    setFeedback(null)
    setDeleting(true)
    try {
      const formData = new FormData()
      formData.set("id", project.id)
      const result: ActionResult = await deleteProject(formData)

      if (!result.ok) {
        setFeedback({ type: "error", text: result.message })
        return
      }

      router.refresh()
    } catch {
      setFeedback({ type: "error", text: "No se pudo conectar con el servidor. Inténtalo de nuevo." })
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Gamepad2 className="h-6 w-6 text-primary" />
          <div>
            <h2 className="text-lg font-semibold text-foreground">{project.name}</h2>
            <p className="text-sm text-muted-foreground">
              {project.game} · <span className="font-mono text-xs">{project.slug}</span>
            </p>
          </div>
        </div>
        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
          {PROJECT_STATUS_LABELS[project.status]}
        </span>
      </div>

      {project.description && (
        <p className="mt-4 whitespace-pre-line text-sm text-muted-foreground">{project.description}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          Creado: {formatDate(project.created_at)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Pencil className="h-3.5 w-3.5" />
          Actualizado: {formatDate(project.updated_at)}
        </span>
      </div>

      <form onSubmit={handleSave} className="mt-6 space-y-4 border-t border-border pt-5" noValidate>
        <h3 className="text-sm font-semibold text-foreground">Editar información básica</h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="edit-project-name" className="mb-1 block text-sm font-medium text-foreground">
              Nombre del proyecto
            </label>
            <input
              id="edit-project-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              disabled={busy}
              maxLength={120}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
              required
            />
          </div>

          <div>
            <label htmlFor="edit-project-status" className="mb-1 block text-sm font-medium text-foreground">
              Etapa del proyecto
            </label>
            <select
              id="edit-project-status"
              value={status}
              onChange={(event) => setStatus(event.target.value as ProjectStatus)}
              disabled={busy}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
            >
              {PROJECT_STATUSES.map((value) => (
                <option key={value} value={value}>
                  {PROJECT_STATUS_LABELS[value]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="edit-project-description" className="mb-1 block text-sm font-medium text-foreground">
            Descripción
          </label>
          <textarea
            id="edit-project-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            disabled={busy}
            maxLength={2000}
            rows={3}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
          />
        </div>

        {feedback && (
          <p
            role={feedback.type === "error" ? "alert" : "status"}
            className={`rounded-lg border px-3 py-2 text-sm ${
              feedback.type === "error"
                ? "border-error/40 bg-error/10 text-error"
                : "border-secondary/40 bg-secondary/10 text-secondary"
            }`}
          >
            {feedback.text}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? "Guardando..." : "Guardar cambios"}
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg border border-error/50 px-4 py-2 text-sm font-medium text-error transition-colors hover:bg-error/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
            {deleting ? "Eliminando..." : "Eliminar proyecto"}
          </button>
        </div>
      </form>
    </div>
  )
}
