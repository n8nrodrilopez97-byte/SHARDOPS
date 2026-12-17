"use client"

import { Calendar, Clock, Folder, LayoutDashboard } from "lucide-react"
import { ProjectManager } from "@/components/project-manager"
import { PROJECT_STATUS_LABELS, type Project } from "@/lib/types"

function formatDate(value: string): string {
  return new Date(value).toLocaleString("es-ES", { dateStyle: "medium", timeStyle: "short" })
}

export function Dashboard({
  projects,
  loadError,
}: {
  projects: Project[]
  loadError: string | null
}) {
  const project = projects[0] ?? null

  return (
    <section className="space-y-6">
      <ProjectManager projects={projects} loadError={loadError} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Readiness Card */}
        <div className="rounded-2xl bg-card p-6 border border-border">
          <div className="flex items-baseline gap-2">
            <LayoutDashboard className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Readiness Score</p>
              <p className="text-3xl font-bold text-primary">—</p>
            </div>
          </div>
          <div className="mt-4 h-2 w-full bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-700" style={{ width: "0%" }}></div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Cálculo pendiente de integración en una fase posterior.</p>
        </div>

        {/* Stage Card */}
        <div className="rounded-2xl bg-card p-6 border border-border">
          <div className="flex items-baseline gap-2">
            <Clock className="w-8 h-8 text-secondary" />
            <div>
              <p className="text-sm text-muted-foreground">Etapa Actual</p>
              <p className="text-xl font-bold text-foreground">
                {project ? PROJECT_STATUS_LABELS[project.status] : "Sin proyecto"}
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {project
              ? "Etapa persistida en Supabase. Puedes modificarla en Mi Proyecto."
              : "Crea tu proyecto MU Online para definir su etapa."}
          </p>
        </div>

        {/* Tasks Card */}
        <div className="rounded-2xl bg-card p-6 border border-border">
          <div className="flex items-baseline gap-2">
            <Folder className="w-8 h-8 text-secondary" />
            <div>
              <p className="text-sm text-muted-foreground">Tareas Pendientes</p>
              <p className="text-xl font-bold text-secondary">—</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Módulo de tareas pendiente de integración. Todavía no hay datos persistidos.
          </p>
        </div>
      </div>

      {/* Project Activity */}
      <div className="rounded-2xl bg-card p-6 border border-border">
        <h3 className="font-semibold text-foreground mb-4">Actividad del Proyecto</h3>
        {project ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/5 transition-colors">
              <Calendar className="w-4 h-4 shrink-0 text-secondary" />
              <div>
                <p className="font-medium text-foreground">Proyecto creado</p>
                <p className="text-xs text-muted-foreground">{formatDate(project.created_at)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/5 transition-colors">
              <Calendar className="w-4 h-4 shrink-0 text-secondary" />
              <div>
                <p className="font-medium text-foreground">Última actualización</p>
                <p className="text-xs text-muted-foreground">{formatDate(project.updated_at)}</p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Aún no hay actividad porque no existe un proyecto.
          </p>
        )}
      </div>
    </section>
  )
}
