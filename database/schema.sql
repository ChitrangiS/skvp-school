-- ============================================================
-- SCHOOL WEBSITE - COMPLETE SUPABASE DATABASE SCHEMA
-- ============================================================
-- Run this in Supabase SQL Editor to set up all tables
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- 1. USERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'school_admin', 'teacher')),
  avatar_url TEXT,
  phone TEXT,
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 2. SITE SETTINGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  school_name TEXT DEFAULT 'School Name',
  school_motto TEXT DEFAULT 'Excellence in Education',
  school_logo_url TEXT,
  school_hero_image_url TEXT,
  school_about TEXT,
  school_address TEXT,
  school_phone TEXT,
  school_email TEXT,
  school_website TEXT,
  school_whatsapp TEXT,
  school_facebook TEXT,
  school_instagram TEXT,
  school_youtube TEXT,
  school_twitter TEXT,
  principal_name TEXT,
  principal_message TEXT,
  principal_photo_url TEXT,
  counter_students INTEGER DEFAULT 2500,
  counter_teachers INTEGER DEFAULT 120,
  counter_years INTEGER DEFAULT 25,
  counter_results INTEGER DEFAULT 98,
  meta_title TEXT DEFAULT 'School Name - Excellence in Education',
  meta_description TEXT DEFAULT 'A premier educational institution committed to academic excellence.',
  meta_keywords TEXT DEFAULT 'school, education, CBSE, CHSE',
  announcement_text TEXT,
  announcement_active BOOLEAN DEFAULT false,
  popup_title TEXT DEFAULT 'Admissions Open 2026-27',
  popup_subtitle TEXT DEFAULT 'Nursery to +2 Science',
  popup_features TEXT DEFAULT 'Smart Classrooms,Science Labs,Hostel Facility,Experienced Faculty',
  popup_active BOOLEAN DEFAULT true,
  popup_button_text TEXT DEFAULT 'Apply Now',
  popup_second_button_text TEXT DEFAULT 'Contact Us',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default settings
INSERT INTO site_settings (id, school_name, school_motto)
VALUES ('00000000-0000-0000-0000-000000000001', 'School Name', 'Excellence in Education')
ON CONFLICT DO NOTHING;

-- ============================================================
-- 3. ADMISSIONS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS admissions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_name TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT,
  address TEXT,
  class_applying TEXT NOT NULL,
  previous_school TEXT,
  documents_urls TEXT[],
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'approved', 'rejected')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 4. NOTICES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS notices (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('admission', 'examination', 'holiday', 'circular', 'urgent', 'general')),
  attachment_url TEXT,
  is_active BOOLEAN DEFAULT true,
  is_pinned BOOLEAN DEFAULT false,
  published_date DATE DEFAULT CURRENT_DATE,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 5. RESULTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS results (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_name TEXT NOT NULL,
  roll_number TEXT NOT NULL,
  photo_url TEXT,
  class TEXT NOT NULL,
  stream TEXT,
  year INTEGER NOT NULL,
  percentage NUMERIC(5,2) NOT NULL,
  grade TEXT,
  total_marks INTEGER,
  subjects JSONB DEFAULT '[]',
  is_topper BOOLEAN DEFAULT false,
  rank INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for search
CREATE INDEX IF NOT EXISTS idx_results_roll ON results(roll_number);
CREATE INDEX IF NOT EXISTS idx_results_name ON results(student_name);
CREATE INDEX IF NOT EXISTS idx_results_year ON results(year);

-- ============================================================
-- 6. TOPPERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS toppers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_name TEXT NOT NULL,
  photo_url TEXT,
  stream TEXT,
  percentage NUMERIC(5,2) NOT NULL,
  year INTEGER NOT NULL,
  achievement TEXT,
  quote TEXT,
  is_featured BOOLEAN DEFAULT false,
  rank INTEGER,
  class TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 7. GALLERY ALBUMS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS gallery_albums (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT CHECK (category IN (
    'annual_function', 'sports_day', 'saraswati_puja',
    'independence_day', 'republic_day', 'science_exhibition',
    'campus_life', 'other'
  )),
  cover_image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 8. GALLERY PHOTOS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS gallery_photos (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  album_id UUID REFERENCES gallery_albums(id) ON DELETE CASCADE,
  photo_url TEXT NOT NULL,
  caption TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_photos_album ON gallery_photos(album_id);

-- ============================================================
-- 9. EVENTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date DATE NOT NULL,
  end_date DATE,
  time TEXT,
  venue TEXT,
  image_url TEXT,
  photo_urls TEXT[],
  category TEXT,
  is_upcoming BOOLEAN DEFAULT true,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 10. FACULTY TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS faculty (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  photo_url TEXT,
  qualification TEXT NOT NULL,
  subject TEXT NOT NULL,
  experience TEXT,
  designation TEXT DEFAULT 'Teacher',
  email TEXT,
  phone TEXT,
  bio TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 11. ACHIEVEMENTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS achievements (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN (
    'academic', 'olympiad', 'sports', 'scholarship', 'competition', 'other'
  )),
  date DATE,
  image_url TEXT,
  student_name TEXT,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 12. TESTIMONIALS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  photo_url TEXT,
  designation TEXT,
  category TEXT CHECK (category IN ('parent', 'student', 'alumni')),
  testimonial TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 13. DOWNLOADS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS downloads (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT CHECK (category IN (
    'prospectus', 'admission_form', 'syllabus', 'holiday_list', 'circular', 'other'
  )),
  file_url TEXT NOT NULL,
  file_size TEXT,
  is_active BOOLEAN DEFAULT true,
  download_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 14. CONTACT MESSAGES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
  replied_at TIMESTAMPTZ,
  reply_message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 15. PLUS TWO SCIENCE SETTINGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS plus_two_science (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT DEFAULT '+2 Science Admission 2026',
  subtitle TEXT,
  description TEXT,
  eligibility TEXT,
  seat_capacity INTEGER DEFAULT 120,
  subject_combinations TEXT DEFAULT 'Physics, Chemistry, Mathematics (PCM); Physics, Chemistry, Biology (PCB)',
  hostel_info TEXT,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  apply_link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default
INSERT INTO plus_two_science (id, title, subtitle, description, eligibility, hostel_info)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  '+2 Science Admission 2026',
  'Build Your Future With Us',
  'Our +2 Science stream offers world-class education with state-of-the-art laboratories and experienced faculty.',
  'Students must have passed 10th standard with minimum 60% marks from a recognized board.',
  'Well-furnished hostel rooms with 24/7 electricity, Wi-Fi, mess facility, and warden supervision.'
) ON CONFLICT DO NOTHING;

-- ============================================================
-- 16. HOMEPAGE SECTIONS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS homepage_sections (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  section_name TEXT UNIQUE NOT NULL,
  is_visible BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  settings JSONB DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default sections
INSERT INTO homepage_sections (section_name, display_order) VALUES
  ('announcement', 0),
  ('hero', 1),
  ('counters', 2),
  ('about', 3),
  ('plus_two_science', 4),
  ('admissions', 5),
  ('toppers', 6),
  ('notices', 7),
  ('events', 8),
  ('gallery', 9),
  ('faculty', 10),
  ('achievements', 11),
  ('testimonials', 12),
  ('downloads', 13),
  ('contact', 14)
ON CONFLICT (section_name) DO NOTHING;

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE admissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
ALTER TABLE toppers ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE faculty ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE plus_two_science ENABLE ROW LEVEL SECURITY;
ALTER TABLE homepage_sections ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public read settings" ON site_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read notices" ON notices FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read results" ON results FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read toppers" ON toppers FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read albums" ON gallery_albums FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read photos" ON gallery_photos FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read events" ON events FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read faculty" ON faculty FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read achievements" ON achievements FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read downloads" ON downloads FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read science" ON plus_two_science FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE POLICY "Public read sections" ON homepage_sections FOR SELECT TO anon, authenticated USING (true);

-- Public insert policies
CREATE POLICY "Public insert admissions" ON admissions FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Public insert contacts" ON contact_messages FOR INSERT TO anon WITH CHECK (true);

-- Authenticated user policies (admin access)
CREATE POLICY "Admin read users" ON users FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admin all settings" ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all admissions" ON admissions FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all notices" ON notices FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all results" ON results FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all toppers" ON toppers FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all albums" ON gallery_albums FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all photos" ON gallery_photos FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all events" ON events FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all faculty" ON faculty FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all achievements" ON achievements FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all testimonials" ON testimonials FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all downloads" ON downloads FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all contacts" ON contact_messages FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all science" ON plus_two_science FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin all sections" ON homepage_sections FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin manage users" ON users FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================
-- STORAGE BUCKETS
-- ============================================================
-- Run these in Supabase SQL Editor or create via Dashboard

INSERT INTO storage.buckets (id, name, public) VALUES ('school-uploads', 'school-uploads', true) ON CONFLICT DO NOTHING;

-- Storage policies
CREATE POLICY "Public view uploads" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'school-uploads');

CREATE POLICY "Authenticated upload" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'school-uploads');

CREATE POLICY "Authenticated update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'school-uploads');

CREATE POLICY "Authenticated delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'school-uploads');

-- ============================================================
-- VIEWS FOR DASHBOARD STATISTICS
-- ============================================================

CREATE OR REPLACE VIEW dashboard_stats AS
SELECT
  (SELECT COUNT(*) FROM admissions) AS total_admissions,
  (SELECT COUNT(*) FROM admissions WHERE status = 'pending') AS pending_admissions,
  (SELECT COUNT(*) FROM admissions WHERE status = 'approved') AS approved_admissions,
  (SELECT COUNT(*) FROM notices WHERE is_active = true) AS active_notices,
  (SELECT COUNT(*) FROM gallery_photos) AS total_photos,
  (SELECT COUNT(*) FROM gallery_albums WHERE is_active = true) AS active_albums,
  (SELECT COUNT(*) FROM events WHERE is_active = true) AS active_events,
  (SELECT COUNT(*) FROM faculty WHERE is_active = true) AS active_faculty,
  (SELECT COUNT(*) FROM testimonials WHERE is_active = true) AS active_testimonials,
  (SELECT COUNT(*) FROM downloads WHERE is_active = true) AS active_downloads,
  (SELECT COUNT(*) FROM achievements WHERE is_active = true) AS active_achievements,
  (SELECT COUNT(*) FROM contact_messages WHERE status = 'new') AS new_messages,
  (SELECT COUNT(*) FROM contact_messages) AS total_messages,
  (SELECT COUNT(*) FROM toppers WHERE is_active = true) AS active_toppers,
  (SELECT COUNT(*) FROM users WHERE is_active = true) AS active_users;

-- ============================================================
-- HELPER: Updated_at trigger
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON site_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_admissions_updated_at BEFORE UPDATE ON admissions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_notices_updated_at BEFORE UPDATE ON notices FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_results_updated_at BEFORE UPDATE ON results FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_toppers_updated_at BEFORE UPDATE ON toppers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_albums_updated_at BEFORE UPDATE ON gallery_albums FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_faculty_updated_at BEFORE UPDATE ON faculty FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_achievements_updated_at BEFORE UPDATE ON achievements FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_downloads_updated_at BEFORE UPDATE ON downloads FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_science_updated_at BEFORE UPDATE ON plus_two_science FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_sections_updated_at BEFORE UPDATE ON homepage_sections FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
