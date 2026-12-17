export const PROJECT_STATUSES = [
  "ideacion",
  "validacion",
  "planificacion",
  "desarrollo",
  "preparacion",
  "lanzamiento",
  "operacion",
] as const

export type ProjectStatus = (typeof PROJECT_STATUSES)[number]

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  ideacion: "Ideación",
  validacion: "Validación",
  planificacion: "Planificación",
  desarrollo: "Desarrollo",
  preparacion: "Preparación",
  lanzamiento: "Lanzamiento",
  operacion: "Operación y Crecimiento",
}

export const GAME_MU_ONLINE = "MU Online"

export type Profile = {
  id: string
  display_name: string | null
  created_at: string
  updated_at: string
}

export type Project = {
  id: string
  owner_id: string
  name: string
  slug: string
  game: string
  description: string
  status: ProjectStatus
  created_at: string
  updated_at: string
}
