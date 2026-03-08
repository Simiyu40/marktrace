export const USER_ROLES = {
  STUDENT: 'student',
  CLASS_REP: 'class_rep',
  ADMIN: 'admin',
} as const

export const ASSIGNMENT_STATUSES = {
  SUBMITTED: 'submitted',
  IN_CUSTODY: 'in_custody',
  CONFIRMED: 'confirmed',
  DISPUTED: 'disputed',
} as const

export const EXAM_SESSION_STATUSES = {
  CHECKED_IN: 'checked_in',
  CHECKED_OUT: 'checked_out',
  COMPLETED: 'completed',
} as const

export const BATCH_SCAN_STATUSES = {
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  SUBMITTED_TO_LECTURER: 'submitted_to_lecturer',
} as const

export const CUSTODY_ACTIONS = {
  SUBMITTED_TO_REP: 'submitted_to_rep',
  REP_TO_LECTURER: 'rep_to_lecturer',
  REP_TO_OFFICE: 'rep_to_office',
} as const

export const DISPUTE_STATUSES = {
  DRAFT: 'draft',
  SUBMITTED: 'submitted',
  UNDER_REVIEW: 'under_review',
  RESOLVED: 'resolved',
} as const

export const NOTIFICATION_TYPES = {
  CUSTODY_TRANSFER: 'custody_transfer',
  EXAM_REMINDER: 'exam_reminder',
  DISPUTE_UPDATE: 'dispute_update',
  ROLE_CHANGE: 'role_change',
} as const
