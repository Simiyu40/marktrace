-- Seed data for development and testing

-- Insert universities
INSERT INTO universities (name, abbreviation, location) VALUES
  ('University of Nairobi', 'UoN', 'Nairobi'),
  ('Kenyatta University', 'KU', 'Nairobi'),
  ('Jomo Kenyatta University of Agriculture and Technology', 'JKUAT', 'Juja'),
  ('Moi University', 'MU', 'Eldoret'),
  ('Strathmore University', 'SU', 'Nairobi'),
  ('Technical University of Kenya', 'TUK', 'Nairobi'),
  ('Maseno University', 'MU', 'Maseno'),
  ('Egerton University', 'EU', 'Njoro');

-- Insert sample units (these will be associated with universities)
INSERT INTO units (unit_code, unit_name, lecturer_name, semester, year, university_id) VALUES
  ('CSC311', 'Database Systems', 'Dr. John Kamau', 'Semester 1', 2024, (SELECT id FROM universities WHERE abbreviation = 'UoN')),
  ('CSC312', 'Software Engineering', 'Prof. Mary Wanjiku', 'Semester 1', 2024, (SELECT id FROM universities WHERE abbreviation = 'UoN')),
  ('CSC313', 'Computer Networks', 'Dr. Peter Ochieng', 'Semester 1', 2024, (SELECT id FROM universities WHERE abbreviation = 'UoN')),
  ('CSC314', 'Operating Systems', 'Dr. Grace Nyambura', 'Semester 2', 2024, (SELECT id FROM universities WHERE abbreviation = 'UoN')),
  ('SIT315', 'Web Development', 'Mr. James Mwangi', 'Semester 1', 2024, (SELECT id FROM universities WHERE abbreviation = 'KU')),
  ('SIT316', 'Mobile App Development', 'Dr. Faith Njeri', 'Semester 1', 2024, (SELECT id FROM universities WHERE abbreviation = 'KU')),
  ('ICS321', 'Data Structures', 'Prof. David Kipchoge', 'Semester 1', 2024, (SELECT id FROM universities WHERE abbreviation = 'JKUAT')),
  ('ICS322', 'Algorithms', 'Dr. Sarah Chemutai', 'Semester 2', 2024, (SELECT id FROM universities WHERE abbreviation = 'JKUAT'));
