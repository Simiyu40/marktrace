import { z } from 'zod'

export const assignmentStatusSchema = z.enum([
  'submitted',
  'in_custody',
  'confirmed',
  'disputed',
])

export const createAssignmentSchema = z.object({
  unitId: z.string().uuid('Please select a unit'),
  title: z.string().min(1, 'Title is required').max(200).optional(),
  imageHashSha256: z.string().length(64, 'Invalid SHA-256 hash'),
  latitude: z.number().min(-90).max(90).nullable(),
  longitude: z.number().min(-180).max(180).nullable(),
  locationName: z.string().max(200).nullable(),
  deviceTimestamp: z.string().datetime().nullable(),
  watermarkMetadata: z.record(z.unknown()).nullable(),
})

export const updateAssignmentStatusSchema = z.object({
  status: assignmentStatusSchema,
})

export type CreateAssignmentInput = z.infer<typeof createAssignmentSchema>
export type UpdateAssignmentStatusInput = z.infer<typeof updateAssignmentStatusSchema>
