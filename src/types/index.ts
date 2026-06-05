export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'school_admin' | 'teacher';
  avatar_url?: string;
  phone?: string;
  is_active: boolean;
  last_login?: string;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: string;
  school_name: string;
  school_motto: string;
  school_logo_url?: string;
  school_hero_image_url?: string;
  school_about?: string;
  school_address?: string;
  school_phone?: string;
  school_email?: string;
  school_website?: string;
  school_whatsapp?: string;
  school_facebook?: string;
  school_instagram?: string;
  school_youtube?: string;
  school_twitter?: string;
  principal_name?: string;
  principal_message?: string;
  principal_photo_url?: string;
  counter_students: number;
  counter_teachers: number;
  counter_years: number;
  counter_results: number;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  announcement_text?: string;
  announcement_active: boolean;
  popup_title?: string;
  popup_subtitle?: string;
  popup_features?: string;
  popup_active: boolean;
  popup_button_text?: string;
  popup_second_button_text?: string;
}

export interface Admission {
  id: string;
  student_name: string;
  parent_name: string;
  mobile: string;
  email?: string;
  address?: string;
  class_applying: string;
  previous_school?: string;
  documents_urls?: string[];
  status: 'pending' | 'reviewed' | 'approved' | 'rejected';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Notice {
  id: string;
  title: string;
  description: string;
  category: 'admission' | 'examination' | 'holiday' | 'circular' | 'urgent' | 'general';
  attachment_url?: string;
  is_active: boolean;
  is_pinned: boolean;
  published_date: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface Result {
  id: string;
  student_name: string;
  roll_number: string;
  photo_url?: string;
  class: string;
  stream?: string;
  year: number;
  percentage: number;
  grade?: string;
  total_marks?: number;
  subjects: { name: string; marks: number }[];
  is_topper: boolean;
  rank?: number;
  created_at: string;
  updated_at: string;
}

export interface Topper {
  id: string;
  student_name: string;
  photo_url?: string;
  stream?: string;
  percentage: number;
  year: number;
  achievement?: string;
  quote?: string;
  is_featured: boolean;
  rank?: number;
  class?: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  description?: string;
  category: string;
  cover_image_url?: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
  photos?: { count: number }[];
  photo_count?: number;
}

export interface GalleryPhoto {
  id: string;
  album_id: string;
  photo_url: string;
  caption?: string;
  display_order: number;
  created_at: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  event_date: string;
  end_date?: string;
  time?: string;
  venue?: string;
  image_url?: string;
  photo_urls?: string[];
  category?: string;
  is_upcoming: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  photo_url?: string;
  qualification: string;
  subject: string;
  experience?: string;
  designation: string;
  email?: string;
  phone?: string;
  bio?: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'academic' | 'olympiad' | 'sports' | 'scholarship' | 'competition' | 'other';
  date?: string;
  image_url?: string;
  student_name?: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  photo_url?: string;
  designation?: string;
  category: 'parent' | 'student' | 'alumni';
  testimonial: string;
  rating?: number;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Download {
  id: string;
  title: string;
  description?: string;
  category: string;
  file_url: string;
  file_size?: string;
  is_active: boolean;
  download_count: number;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  replied_at?: string;
  reply_message?: string;
  created_at: string;
}

export interface PlusTwoScience {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  eligibility?: string;
  seat_capacity: number;
  subject_combinations?: string;
  hostel_info?: string;
  image_url?: string;
  is_active: boolean;
  apply_link?: string;
  created_at: string;
  updated_at: string;
}

export interface HomepageSection {
  id: string;
  section_name: string;
  is_visible: boolean;
  display_order: number;
  settings: Record<string, unknown>;
  updated_at: string;
}

export interface DashboardStats {
  total_admissions: number;
  pending_admissions: number;
  approved_admissions: number;
  active_notices: number;
  total_photos: number;
  active_albums: number;
  active_events: number;
  active_faculty: number;
  active_testimonials: number;
  active_downloads: number;
  active_achievements: number;
  new_messages: number;
  total_messages: number;
  active_toppers: number;
  active_users: number;
}
