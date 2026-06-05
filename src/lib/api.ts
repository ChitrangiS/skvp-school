import { supabase } from './supabase-client';
import type {
  SiteSettings, Admission, Notice, Result, Topper,
  GalleryAlbum, GalleryPhoto, SchoolEvent, FacultyMember,
  Achievement, Testimonial, Download, ContactMessage,
  PlusTwoScience, HomepageSection, DashboardStats, User
} from '@/types';

// ============================================================
// SITE SETTINGS
// ============================================================
export async function getSiteSettings(): Promise<SiteSettings | null> {
  const { data } = await supabase
    .from('site_settings')
    .select('*')
    .single();
  return data;
}

export async function updateSiteSettings(settings: Partial<SiteSettings>) {
  const { data, error } = await supabase
    .from('site_settings')
    .update(settings)
    .eq('id', '00000000-0000-0000-0000-000000000001')
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ============================================================
// DASHBOARD STATS
// ============================================================
export async function getDashboardStats(): Promise<DashboardStats | null> {
  const { data } = await supabase
    .from('dashboard_stats')
    .select('*')
    .single();
  return data;
}

// ============================================================
// ADMISSIONS
// ============================================================
export async function submitAdmission(admission: Omit<Admission, 'id' | 'status' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('admissions')
    .insert(admission)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getAdmissions() {
  const { data, error } = await supabase
    .from('admissions')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function updateAdmission(id: string, updates: Partial<Admission>) {
  const { data, error } = await supabase
    .from('admissions')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ============================================================
// NOTICES
// ============================================================
export async function getPublicNotices() {
  const { data } = await supabase
    .from('notices')
    .select('*')
    .eq('is_active', true)
    .order('is_pinned', { ascending: false })
    .order('published_date', { ascending: false });
  return data || [];
}

export async function getAdminNotices() {
  const { data, error } = await supabase
    .from('notices')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createNotice(notice: Omit<Notice, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('notices')
    .insert(notice)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateNotice(id: string, updates: Partial<Notice>) {
  const { data, error } = await supabase
    .from('notices')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteNotice(id: string) {
  const { error } = await supabase.from('notices').delete().eq('id', id);
  if (error) throw error;
}

// ============================================================
// RESULTS
// ============================================================
export async function searchResults(query: string, year?: number) {
  let q = supabase
    .from('results')
    .select('*')
    .order('percentage', { ascending: false });

  if (year) q = q.eq('year', year);

  const { data, error } = await q;
  if (error) throw error;

  if (!query) return data;
  return data.filter(
    (r) =>
      r.roll_number.toLowerCase().includes(query.toLowerCase()) ||
      r.student_name.toLowerCase().includes(query.toLowerCase())
  );
}

export async function getAdminResults() {
  const { data, error } = await supabase
    .from('results')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createResult(result: Omit<Result, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('results')
    .insert(result)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateResult(id: string, updates: Partial<Result>) {
  const { data, error } = await supabase
    .from('results')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteResult(id: string) {
  const { error } = await supabase.from('results').delete().eq('id', id);
  if (error) throw error;
}

// ============================================================
// TOPPERS
// ============================================================
export async function getPublicToppers() {
  const { data } = await supabase
    .from('toppers')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true })
    .order('year', { ascending: false });
  return data || [];
}

export async function getAdminToppers() {
  const { data, error } = await supabase
    .from('toppers')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createTopper(topper: Omit<Topper, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('toppers')
    .insert(topper)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateTopper(id: string, updates: Partial<Topper>) {
  const { data, error } = await supabase
    .from('toppers')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteTopper(id: string) {
  const { error } = await supabase.from('toppers').delete().eq('id', id);
  if (error) throw error;
}

// ============================================================
// GALLERY
// ============================================================
export async function getPublicAlbums() {
  const { data } = await supabase
    .from('gallery_albums')
    .select('*, photos:gallery_photos(count)')
    .eq('is_active', true)
    .order('display_order', { ascending: true });
  return data || [];
}

export async function getAlbumPhotos(albumId: string) {
  const { data } = await supabase
    .from('gallery_photos')
    .select('*')
    .eq('album_id', albumId)
    .order('display_order', { ascending: true });
  return data || [];
}

export async function getAdminAlbums() {
  const { data, error } = await supabase
    .from('gallery_albums')
    .select('*, photos:gallery_photos(count)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createAlbum(album: Omit<GalleryAlbum, 'id' | 'created_at' | 'updated_at' | 'photos'>) {
  const { data, error } = await supabase
    .from('gallery_albums')
    .insert(album)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateAlbum(id: string, updates: Partial<GalleryAlbum>) {
  const { data, error } = await supabase
    .from('gallery_albums')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteAlbum(id: string) {
  const { error } = await supabase.from('gallery_albums').delete().eq('id', id);
  if (error) throw error;
}

export async function uploadPhotos(albumId: string, photos: Omit<GalleryPhoto, 'id' | 'created_at'>[]) {
  const { data, error } = await supabase
    .from('gallery_photos')
    .insert(photos.map((p) => ({ ...p, album_id: albumId })))
    .select();
  if (error) throw error;
  return data;
}

export async function deletePhoto(id: string) {
  const { error } = await supabase.from('gallery_photos').delete().eq('id', id);
  if (error) throw error;
}

// ============================================================
// EVENTS
// ============================================================
export async function getPublicEvents() {
  const { data } = await supabase
    .from('events')
    .select('*')
    .eq('is_active', true)
    .order('event_date', { ascending: false });
  return data || [];
}

export async function getAdminEvents() {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createEvent(event: Omit<SchoolEvent, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('events')
    .insert(event)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateEvent(id: string, updates: Partial<SchoolEvent>) {
  const { data, error } = await supabase
    .from('events')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteEvent(id: string) {
  const { error } = await supabase.from('events').delete().eq('id', id);
  if (error) throw error;
}

// ============================================================
// FACULTY
// ============================================================
export async function getPublicFaculty() {
  const { data } = await supabase
    .from('faculty')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });
  return data || [];
}

export async function getAdminFaculty() {
  const { data, error } = await supabase
    .from('faculty')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createFaculty(faculty: Omit<FacultyMember, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('faculty')
    .insert(faculty)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateFaculty(id: string, updates: Partial<FacultyMember>) {
  const { data, error } = await supabase
    .from('faculty')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteFaculty(id: string) {
  const { error } = await supabase.from('faculty').delete().eq('id', id);
  if (error) throw error;
}

// ============================================================
// ACHIEVEMENTS
// ============================================================
export async function getPublicAchievements() {
  const { data } = await supabase
    .from('achievements')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });
  return data || [];
}

export async function getAdminAchievements() {
  const { data, error } = await supabase
    .from('achievements')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createAchievement(achievement: Omit<Achievement, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('achievements')
    .insert(achievement)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateAchievement(id: string, updates: Partial<Achievement>) {
  const { data, error } = await supabase
    .from('achievements')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteAchievement(id: string) {
  const { error } = await supabase.from('achievements').delete().eq('id', id);
  if (error) throw error;
}

// ============================================================
// TESTIMONIALS
// ============================================================
export async function getPublicTestimonials() {
  const { data } = await supabase
    .from('testimonials')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });
  return data || [];
}

export async function getAdminTestimonials() {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createTestimonial(testimonial: Omit<Testimonial, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('testimonials')
    .insert(testimonial)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateTestimonial(id: string, updates: Partial<Testimonial>) {
  const { data, error } = await supabase
    .from('testimonials')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteTestimonial(id: string) {
  const { error } = await supabase.from('testimonials').delete().eq('id', id);
  if (error) throw error;
}

// ============================================================
// DOWNLOADS
// ============================================================
export async function getPublicDownloads() {
  const { data } = await supabase
    .from('downloads')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });
  return data || [];
}

export async function getAdminDownloads() {
  const { data, error } = await supabase
    .from('downloads')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createDownload(download: Omit<Download, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('downloads')
    .insert(download)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateDownload(id: string, updates: Partial<Download>) {
  const { data, error } = await supabase
    .from('downloads')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteDownload(id: string) {
  const { error } = await supabase.from('downloads').delete().eq('id', id);
  if (error) throw error;
}

// ============================================================
// CONTACT MESSAGES
// ============================================================
export async function submitContactMessage(message: Omit<ContactMessage, 'id' | 'status' | 'created_at' | 'replied_at' | 'reply_message'>) {
  const { data, error } = await supabase
    .from('contact_messages')
    .insert(message)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getContactMessages() {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function updateContactMessage(id: string, updates: Partial<ContactMessage>) {
  const { data, error } = await supabase
    .from('contact_messages')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ============================================================
// PLUS TWO SCIENCE
// ============================================================
export async function getPlusTwoScience(): Promise<PlusTwoScience | null> {
  const { data } = await supabase
    .from('plus_two_science')
    .select('*')
    .eq('is_active', true)
    .single();
  return data;
}

export async function updatePlusTwoScience(id: string, updates: Partial<PlusTwoScience>) {
  const { data, error } = await supabase
    .from('plus_two_science')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ============================================================
// HOMEPAGE SECTIONS
// ============================================================
export async function getHomepageSections(): Promise<HomepageSection[]> {
  const { data } = await supabase
    .from('homepage_sections')
    .select('*')
    .order('display_order', { ascending: true });
  return data || [];
}

export async function updateHomepageSection(sectionName: string, updates: Partial<HomepageSection>) {
  const { data, error } = await supabase
    .from('homepage_sections')
    .update(updates)
    .eq('section_name', sectionName)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ============================================================
// USERS MANAGEMENT
// ============================================================
export async function getAdminUsers() {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function updateUser(id: string, updates: Partial<User>) {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ============================================================
// FILE UPLOAD
// ============================================================
export async function uploadFile(file: File, path: string) {
  const { data, error } = await supabase.storage
    .from('school-uploads')
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    });
  if (error) throw error;
  return data.path;
}

export async function deleteFile(path: string) {
  const { error } = await supabase.storage
    .from('school-uploads')
    .remove([path]);
  if (error) throw error;
}
