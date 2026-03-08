-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE batch_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE custody_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE dispute_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles RLS Policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update any profile"
  ON profiles FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Universities RLS Policies (read-only for all authenticated users)
CREATE POLICY "Authenticated users can view universities"
  ON universities FOR SELECT
  TO authenticated
  USING (true);

-- Units RLS Policies
CREATE POLICY "Users can view units from their university"
  ON units FOR SELECT
  USING (
    university_id IN (
      SELECT university_id FROM profiles WHERE id = auth.uid()
    )
  );

CREATE POLICY "Users can create units"
  ON units FOR INSERT
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Users can update units they created"
  ON units FOR UPDATE
  USING (created_by = auth.uid());

-- Assignments RLS Policies
CREATE POLICY "Students can view own assignments"
  ON assignments FOR SELECT
  USING (student_id = auth.uid());

CREATE POLICY "Students can create assignments"
  ON assignments FOR INSERT
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can update status of own assignments"
  ON assignments FOR UPDATE
  USING (student_id = auth.uid() AND is_locked = false)
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Class reps can update assignment status"
  ON assignments FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'class_rep'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'class_rep'
    )
  );

CREATE POLICY "Admins can view all assignments"
  ON assignments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Exam Sessions RLS Policies
CREATE POLICY "Students can view own exam sessions"
  ON exam_sessions FOR SELECT
  USING (student_id = auth.uid());

CREATE POLICY "Students can create exam sessions"
  ON exam_sessions FOR INSERT
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can update own exam sessions"
  ON exam_sessions FOR UPDATE
  USING (student_id = auth.uid() AND is_locked = false)
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Admins can view all exam sessions"
  ON exam_sessions FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Batch Scans RLS Policies
CREATE POLICY "Class reps can view own batch scans"
  ON batch_scans FOR SELECT
  USING (class_rep_id = auth.uid());

CREATE POLICY "Class reps can create batch scans"
  ON batch_scans FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('class_rep', 'admin')
    )
  );

CREATE POLICY "Class reps can update own batch scans"
  ON batch_scans FOR UPDATE
  USING (class_rep_id = auth.uid());

CREATE POLICY "Admins can view all batch scans"
  ON batch_scans FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Custody Logs RLS Policies
CREATE POLICY "Users can view custody logs involving them"
  ON custody_logs FOR SELECT
  USING (from_user_id = auth.uid() OR to_user_id = auth.uid());

CREATE POLICY "Class reps can create custody logs"
  ON custody_logs FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('class_rep', 'admin')
    )
  );

CREATE POLICY "Admins can view all custody logs"
  ON custody_logs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Dispute Reports RLS Policies
CREATE POLICY "Students can view own disputes"
  ON dispute_reports FOR SELECT
  USING (student_id = auth.uid());

CREATE POLICY "Students can create disputes"
  ON dispute_reports FOR INSERT
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can update own disputes"
  ON dispute_reports FOR UPDATE
  USING (student_id = auth.uid());

CREATE POLICY "Admins can view all disputes"
  ON dispute_reports FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update any dispute"
  ON dispute_reports FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Notifications RLS Policies
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "Service role can create notifications"
  ON notifications FOR INSERT
  WITH CHECK (true);
