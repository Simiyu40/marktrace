-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enums
CREATE TYPE user_role AS ENUM ('student', 'class_rep', 'admin');
CREATE TYPE assignment_status AS ENUM ('submitted', 'in_custody', 'confirmed', 'disputed');
CREATE TYPE exam_session_status AS ENUM ('checked_in', 'checked_out', 'completed');
CREATE TYPE batch_scan_status AS ENUM ('in_progress', 'completed', 'submitted_to_lecturer');
CREATE TYPE custody_action AS ENUM ('submitted_to_rep', 'rep_to_lecturer', 'rep_to_office');
CREATE TYPE dispute_status AS ENUM ('draft', 'submitted', 'under_review', 'resolved');
CREATE TYPE notification_type AS ENUM ('custody_transfer', 'exam_reminder', 'dispute_update', 'role_change');

-- Create universities table
CREATE TABLE IF NOT EXISTS universities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  abbreviation TEXT NOT NULL,
  location TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  student_id TEXT UNIQUE,
  university_id UUID REFERENCES universities(id),
  role user_role DEFAULT 'student',
  avatar_url TEXT,
  qr_code_data TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create units table
CREATE TABLE IF NOT EXISTS units (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  unit_code TEXT NOT NULL UNIQUE,
  unit_name TEXT NOT NULL,
  lecturer_name TEXT,
  semester TEXT,
  year INTEGER DEFAULT EXTRACT(YEAR FROM NOW()),
  university_id UUID REFERENCES universities(id),
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create assignments table
CREATE TABLE IF NOT EXISTS assignments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  unit_id UUID NOT NULL REFERENCES units(id),
  title TEXT,
  cover_photo_url TEXT,
  watermarked_photo_url TEXT,
  image_hash_sha256 TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  location_name TEXT,
  server_timestamp TIMESTAMPTZ DEFAULT NOW(),
  device_timestamp TIMESTAMPTZ,
  watermark_metadata JSONB,
  status assignment_status DEFAULT 'submitted',
  is_locked BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create exam_sessions table
CREATE TABLE IF NOT EXISTS exam_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  unit_id UUID NOT NULL REFERENCES units(id),
  exam_venue TEXT NOT NULL,
  booklet_serial_number TEXT,
  checkin_latitude DOUBLE PRECISION NOT NULL,
  checkin_longitude DOUBLE PRECISION NOT NULL,
  checkin_time TIMESTAMPTZ DEFAULT NOW(),
  checkout_latitude DOUBLE PRECISION,
  checkout_longitude DOUBLE PRECISION,
  checkout_time TIMESTAMPTZ,
  post_exam_selfie_url TEXT,
  selfie_hash_sha256 TEXT,
  status exam_session_status DEFAULT 'checked_in',
  is_locked BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create batch_scans table
CREATE TABLE IF NOT EXISTS batch_scans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  class_rep_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  unit_id UUID NOT NULL REFERENCES units(id),
  total_papers INTEGER,
  batch_location TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  scan_timestamp TIMESTAMPTZ DEFAULT NOW(),
  status batch_scan_status DEFAULT 'in_progress',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create custody_logs table
CREATE TABLE IF NOT EXISTS custody_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assignment_id UUID NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  batch_scan_id UUID REFERENCES batch_scans(id),
  from_user_id UUID NOT NULL REFERENCES profiles(id),
  to_user_id UUID NOT NULL REFERENCES profiles(id),
  action custody_action NOT NULL,
  notes TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Create dispute_reports table
CREATE TABLE IF NOT EXISTS dispute_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  assignment_id UUID REFERENCES assignments(id),
  exam_session_id UUID REFERENCES exam_sessions(id),
  unit_code TEXT NOT NULL,
  description TEXT,
  pdf_url TEXT,
  evidence_summary JSONB,
  status dispute_status DEFAULT 'draft',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  type notification_type NOT NULL,
  metadata JSONB,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_profiles_university ON profiles(university_id);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_student_id ON profiles(student_id);

CREATE INDEX idx_units_university ON units(university_id);
CREATE INDEX idx_units_code ON units(unit_code);

CREATE INDEX idx_assignments_student ON assignments(student_id);
CREATE INDEX idx_assignments_unit ON assignments(unit_id);
CREATE INDEX idx_assignments_status ON assignments(status);
CREATE INDEX idx_assignments_created ON assignments(created_at DESC);

CREATE INDEX idx_exam_sessions_student ON exam_sessions(student_id);
CREATE INDEX idx_exam_sessions_unit ON exam_sessions(unit_id);
CREATE INDEX idx_exam_sessions_status ON exam_sessions(status);
CREATE INDEX idx_exam_sessions_created ON exam_sessions(created_at DESC);

CREATE INDEX idx_batch_scans_rep ON batch_scans(class_rep_id);
CREATE INDEX idx_batch_scans_unit ON batch_scans(unit_id);
CREATE INDEX idx_batch_scans_status ON batch_scans(status);

CREATE INDEX idx_custody_logs_assignment ON custody_logs(assignment_id);
CREATE INDEX idx_custody_logs_batch ON custody_logs(batch_scan_id);

CREATE INDEX idx_disputes_student ON dispute_reports(student_id);
CREATE INDEX idx_disputes_status ON dispute_reports(status);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);
