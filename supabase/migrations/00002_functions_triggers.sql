-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, created_at, updated_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'student',
    NOW(),
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update profiles updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Function to lock assignment after creation
CREATE OR REPLACE FUNCTION public.lock_assignment()
RETURNS trigger AS $$
BEGIN
  NEW.is_locked = true;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to lock assignments after insert
CREATE TRIGGER lock_assignment_on_insert
  BEFORE INSERT ON assignments
  FOR EACH ROW EXECUTE FUNCTION public.lock_assignment();

-- Function to lock exam session when completed
CREATE OR REPLACE FUNCTION public.lock_exam_session()
RETURNS trigger AS $$
BEGIN
  IF NEW.status = 'completed' THEN
    NEW.is_locked = true;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to lock exam sessions when completed
CREATE TRIGGER lock_exam_session_on_complete
  BEFORE UPDATE ON exam_sessions
  FOR EACH ROW EXECUTE FUNCTION public.lock_exam_session();

-- Function to generate QR code data for profile
CREATE OR REPLACE FUNCTION public.generate_qr_code_data()
RETURNS trigger AS $$
BEGIN
  NEW.qr_code_data = json_build_object(
    'student_id', NEW.id,
    'student_number', NEW.student_id,
    'name', NEW.full_name,
    'timestamp', NOW()
  )::text;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to generate QR code data for new profiles
CREATE TRIGGER generate_profile_qr_code
  BEFORE INSERT ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.generate_qr_code_data();
