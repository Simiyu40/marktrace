import { z } from 'zod'

export const userRoleSchema = z.enum(['student', 'class_rep', 'admin'])

export const profileSchema = z.object({
  id: z.string().uuid(),
  fullName: z.string().min(2, 'Full name must be at least 2 characters').nullable(),
  email: z.string().email('Invalid email address').nullable(),
  phone: z.string().min(10, 'Phone number must be at least 10 digits').nullable(),
  studentId: z.string().min(1, 'Student ID is required').nullable(),
  universityId: z.string().uuid().nullable(),
  role: userRoleSchema,
  avatarUrl: z.string().url().nullable(),
  qrCodeData: z.string().nullable(),
})

export const updateProfileSchema = profileSchema.partial().omit({ id: true })

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  studentId: z.string().min(1, 'Student ID is required'),
  universityId: z.string().uuid('Please select a university'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits').optional(),
})

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
})

export type ProfileInput = z.infer<typeof profileSchema>
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
