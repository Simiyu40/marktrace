import { z } from 'zod'

export const batchScanStatusSchema = z.enum([
  'in_progress',
  'completed',
  'submitted_to_lecturer',
])

export const createBatchScanSchema = z.object({
  unitId: z.string().uuid('Please select a unit'),
  batchLocation: z.string().max(200).nullable(),
  latitude: z.number().min(-90).max(90).nullable(),
  longitude: z.number().min(-180).max(180).nullable(),
})

export const confirmBatchScanSchema = z.object({
  batchScanId: z.string().uuid(),
  studentQrData: z.object({
    studentId: z.string().uuid(),
    assignmentId: z.string().uuid(),
    unitCode: z.string(),
    timestamp: z.string().datetime(),
  }),
})

export const completeBatchScanSchema = z.object({
  totalPapers: z.number().int().min(1, 'Total papers must be at least 1'),
})

export type CreateBatchScanInput = z.infer<typeof createBatchScanSchema>
export type ConfirmBatchScanInput = z.infer<typeof confirmBatchScanSchema>
export type CompleteBatchScanInput = z.infer<typeof completeBatchScanSchema>
