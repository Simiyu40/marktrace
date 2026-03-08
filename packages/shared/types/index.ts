export * from './database'
import type { Enums } from './database'

export type UserRole = Enums<'user_role'>
export type AssignmentStatus = Enums<'assignment_status'>
export type ExamSessionStatus = Enums<'exam_session_status'>
export type BatchScanStatus = Enums<'batch_scan_status'>
export type CustodyAction = Enums<'custody_action'>
export type DisputeStatus = Enums<'dispute_status'>
export type NotificationType = Enums<'notification_type'>

export interface User {
  id: string
  fullName: string | null
  email: string | null
  phone: string | null
  studentId: string | null
  universityId: string | null
  role: UserRole
  avatarUrl: string | null
  qrCodeData: string | null
  createdAt: string
  updatedAt: string
}

export interface University {
  id: string
  name: string
  abbreviation: string
  location: string | null
  isActive: boolean
  createdAt: string
}

export interface Unit {
  id: string
  unitCode: string
  unitName: string
  lecturerName: string | null
  semester: string | null
  year: number
  universityId: string | null
  createdBy: string | null
  createdAt: string
}

export interface Assignment {
  id: string
  studentId: string
  unitId: string
  title: string | null
  coverPhotoUrl: string | null
  watermarkedPhotoUrl: string | null
  imageHashSha256: string
  latitude: number | null
  longitude: number | null
  locationName: string | null
  serverTimestamp: string
  deviceTimestamp: string | null
  watermarkMetadata: Record<string, unknown> | null
  status: AssignmentStatus
  isLocked: boolean
  createdAt: string
}

export interface ExamSession {
  id: string
  studentId: string
  unitId: string
  examVenue: string
  bookletSerialNumber: string | null
  checkinLatitude: number
  checkinLongitude: number
  checkinTime: string
  checkoutLatitude: number | null
  checkoutLongitude: number | null
  checkoutTime: string | null
  postExamSelfieUrl: string | null
  selfieHashSha256: string | null
  status: ExamSessionStatus
  isLocked: boolean
  createdAt: string
}

export interface BatchScan {
  id: string
  classRepId: string
  unitId: string
  totalPapers: number | null
  batchLocation: string | null
  latitude: number | null
  longitude: number | null
  scanTimestamp: string
  status: BatchScanStatus
  createdAt: string
}

export interface CustodyLog {
  id: string
  assignmentId: string
  batchScanId: string | null
  fromUserId: string
  toUserId: string
  action: CustodyAction
  notes: string | null
  timestamp: string
}

export interface DisputeReport {
  id: string
  studentId: string
  assignmentId: string | null
  examSessionId: string | null
  unitCode: string
  description: string | null
  pdfUrl: string | null
  evidenceSummary: Record<string, unknown> | null
  status: DisputeStatus
  createdAt: string
}

export interface Notification {
  id: string
  userId: string
  title: string
  body: string
  type: NotificationType
  metadata: Record<string, unknown> | null
  isRead: boolean
  createdAt: string
}

export interface AssignmentWithRelations extends Assignment {
  unit?: Unit
  student?: User
  custodyLogs?: CustodyLog[]
}

export interface ExamSessionWithRelations extends ExamSession {
  unit?: Unit
  student?: User
}

export interface UserWithUniversity extends User {
  university?: University
}
