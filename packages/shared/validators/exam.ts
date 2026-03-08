import { z } from 'zod'

export const examSessionStatusSchema = z.enum([
  'checked_in',
  'checked_out',
  'completed',
])

export const checkinExamSchema = z.object({
  unitId: z.string().uuid('Please select a unit'),
  examVenue: z.string().min(1, 'Exam venue is required').max(200),
  checkinLatitude: z.number().min(-90).max(90),
  checkinLongitude: z.number().min(-180).max(180),
})

export const checkoutExamSchema = z.object({
  bookletSerialNumber: z.string().min(1, 'Booklet serial number is required').max(50),
  checkoutLatitude: z.number().min(-90).max(90),
  checkoutLongitude: z.number().min(-180).max(180),
})

export const completeExamSchema = z.object({
  selfieHashSha256: z.string().length(64, 'Invalid SHA-256 hash'),
})

export type CheckinExamInput = z.infer<typeof checkinExamSchema>
export type CheckoutExamInput = z.infer<typeof checkoutExamSchema>
export type CompleteExamInput = z.infer<typeof completeExamSchema>
