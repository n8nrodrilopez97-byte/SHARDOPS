import { z } from "zod"
import { PROJECT_STATUSES } from "@/lib/types"

const nameSchema = z
  .string()
  .trim()
  .min(2, "El nombre debe tener al menos 2 caracteres.")
  .max(120, "El nombre no puede superar 120 caracteres.")

const descriptionSchema = z
  .string()
  .trim()
  .max(2000, "La descripción no puede superar 2000 caracteres.")

export const createProjectSchema = z.object({
  name: nameSchema,
  description: descriptionSchema,
})

export const updateProjectSchema = z.object({
  id: z.string().uuid("El identificador del proyecto no es válido."),
  name: nameSchema,
  description: descriptionSchema,
  status: z.enum(PROJECT_STATUSES, {
    errorMap: () => ({ message: "La etapa seleccionada no es válida." }),
  }),
})

export const deleteProjectSchema = z.object({
  id: z.string().uuid("El identificador del proyecto no es válido."),
})

export type ActionResult = {
  ok: boolean
  message: string
}
