export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      assignments: {
        Row: {
          cover_photo_url: string | null
          created_at: string | null
          device_timestamp: string | null
          id: string
          image_hash_sha256: string
          is_locked: boolean | null
          latitude: number | null
          location_name: string | null
          longitude: number | null
          server_timestamp: string | null
          status: Database["public"]["Enums"]["assignment_status"] | null
          student_id: string
          title: string | null
          unit_id: string
          watermark_metadata: Json | null
          watermarked_photo_url: string | null
        }
        Insert: {
          cover_photo_url?: string | null
          created_at?: string | null
          device_timestamp?: string | null
          id?: string
          image_hash_sha256: string
          is_locked?: boolean | null
          latitude?: number | null
          location_name?: string | null
          longitude?: number | null
          server_timestamp?: string | null
          status?: Database["public"]["Enums"]["assignment_status"] | null
          student_id: string
          title?: string | null
          unit_id: string
          watermark_metadata?: Json | null
          watermarked_photo_url?: string | null
        }
        Update: {
          cover_photo_url?: string | null
          created_at?: string | null
          device_timestamp?: string | null
          id?: string
          image_hash_sha256?: string
          is_locked?: boolean | null
          latitude?: number | null
          location_name?: string | null
          longitude?: number | null
          server_timestamp?: string | null
          status?: Database["public"]["Enums"]["assignment_status"] | null
          student_id?: string
          title?: string | null
          unit_id?: string
          watermark_metadata?: Json | null
          watermarked_photo_url?: string | null
        }
      }
      batch_scans: {
        Row: {
          batch_location: string | null
          class_rep_id: string
          created_at: string | null
          id: string
          latitude: number | null
          longitude: number | null
          scan_timestamp: string | null
          status: Database["public"]["Enums"]["batch_scan_status"] | null
          total_papers: number | null
          unit_id: string
        }
        Insert: {
          batch_location?: string | null
          class_rep_id: string
          created_at?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          scan_timestamp?: string | null
          status?: Database["public"]["Enums"]["batch_scan_status"] | null
          total_papers?: number | null
          unit_id: string
        }
        Update: {
          batch_location?: string | null
          class_rep_id?: string
          created_at?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          scan_timestamp?: string | null
          status?: Database["public"]["Enums"]["batch_scan_status"] | null
          total_papers?: number | null
          unit_id?: string
        }
      }
      custody_logs: {
        Row: {
          action: Database["public"]["Enums"]["custody_action"]
          assignment_id: string
          batch_scan_id: string | null
          from_user_id: string
          id: string
          notes: string | null
          timestamp: string | null
          to_user_id: string
        }
        Insert: {
          action: Database["public"]["Enums"]["custody_action"]
          assignment_id: string
          batch_scan_id?: string | null
          from_user_id: string
          id?: string
          notes?: string | null
          timestamp?: string | null
          to_user_id: string
        }
        Update: {
          action?: Database["public"]["Enums"]["custody_action"]
          assignment_id?: string
          batch_scan_id?: string | null
          from_user_id?: string
          id?: string
          notes?: string | null
          timestamp?: string | null
          to_user_id?: string
        }
      }
      dispute_reports: {
        Row: {
          assignment_id: string | null
          created_at: string | null
          description: string | null
          evidence_summary: Json | null
          exam_session_id: string | null
          id: string
          pdf_url: string | null
          status: Database["public"]["Enums"]["dispute_status"] | null
          student_id: string
          unit_code: string
        }
        Insert: {
          assignment_id?: string | null
          created_at?: string | null
          description?: string | null
          evidence_summary?: Json | null
          exam_session_id?: string | null
          id?: string
          pdf_url?: string | null
          status?: Database["public"]["Enums"]["dispute_status"] | null
          student_id: string
          unit_code: string
        }
        Update: {
          assignment_id?: string | null
          created_at?: string | null
          description?: string | null
          evidence_summary?: Json | null
          exam_session_id?: string | null
          id?: string
          pdf_url?: string | null
          status?: Database["public"]["Enums"]["dispute_status"] | null
          student_id?: string
          unit_code?: string
        }
      }
      exam_sessions: {
        Row: {
          booklet_serial_number: string | null
          checkin_latitude: number
          checkin_longitude: number
          checkin_time: string | null
          checkout_latitude: number | null
          checkout_longitude: number | null
          checkout_time: string | null
          created_at: string | null
          exam_venue: string
          id: string
          is_locked: boolean | null
          post_exam_selfie_url: string | null
          selfie_hash_sha256: string | null
          status: Database["public"]["Enums"]["exam_session_status"] | null
          student_id: string
          unit_id: string
        }
        Insert: {
          booklet_serial_number?: string | null
          checkin_latitude: number
          checkin_longitude: number
          checkin_time?: string | null
          checkout_latitude?: number | null
          checkout_longitude?: number | null
          checkout_time?: string | null
          created_at?: string | null
          exam_venue: string
          id?: string
          is_locked?: boolean | null
          post_exam_selfie_url?: string | null
          selfie_hash_sha256?: string | null
          status?: Database["public"]["Enums"]["exam_session_status"] | null
          student_id: string
          unit_id: string
        }
        Update: {
          booklet_serial_number?: string | null
          checkin_latitude?: number
          checkin_longitude?: number
          checkin_time?: string | null
          checkout_latitude?: number | null
          checkout_longitude?: number | null
          checkout_time?: string | null
          created_at?: string | null
          exam_venue?: string
          id?: string
          is_locked?: boolean | null
          post_exam_selfie_url?: string | null
          selfie_hash_sha256?: string | null
          status?: Database["public"]["Enums"]["exam_session_status"] | null
          student_id?: string
          unit_id?: string
        }
      }
      notifications: {
        Row: {
          body: string
          created_at: string | null
          id: string
          is_read: boolean | null
          metadata: Json | null
          title: string
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Insert: {
          body: string
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          metadata?: Json | null
          title: string
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          metadata?: Json | null
          title?: string
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
        }
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          qr_code_data: string | null
          role: Database["public"]["Enums"]["user_role"] | null
          student_id: string | null
          university_id: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          qr_code_data?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          student_id?: string | null
          university_id?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          qr_code_data?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          student_id?: string | null
          university_id?: string | null
          updated_at?: string | null
        }
      }
      units: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          lecturer_name: string | null
          semester: string | null
          unit_code: string
          unit_name: string
          university_id: string | null
          year: number | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          lecturer_name?: string | null
          semester?: string | null
          unit_code: string
          unit_name: string
          university_id?: string | null
          year?: number | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          lecturer_name?: string | null
          semester?: string | null
          unit_code?: string
          unit_name?: string
          university_id?: string | null
          year?: number | null
        }
      }
      universities: {
        Row: {
          abbreviation: string
          created_at: string | null
          id: string
          is_active: boolean | null
          location: string | null
          name: string
        }
        Insert: {
          abbreviation: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          location?: string | null
          name: string
        }
        Update: {
          abbreviation?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          location?: string | null
          name?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      assignment_status: "submitted" | "in_custody" | "confirmed" | "disputed"
      batch_scan_status: "in_progress" | "completed" | "submitted_to_lecturer"
      custody_action: "submitted_to_rep" | "rep_to_lecturer" | "rep_to_office"
      dispute_status: "draft" | "submitted" | "under_review" | "resolved"
      exam_session_status: "checked_in" | "checked_out" | "completed"
      notification_type: "custody_transfer" | "exam_reminder" | "dispute_update" | "role_change"
      user_role: "student" | "class_rep" | "admin"
    }
  }
}

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"]

export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"]

export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"]

export type Enums<T extends keyof Database["public"]["Enums"]> =
  Database["public"]["Enums"][T]
