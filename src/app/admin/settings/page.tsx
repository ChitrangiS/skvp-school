'use client';

import React, { useEffect, useState } from 'react';
import AdminForm from '@/components/admin/AdminForm';
import FileUpload from '@/components/ui/FileUpload';
import { getSiteSettings, updateSiteSettings, uploadFile } from '@/lib/api';
import type { SiteSettings } from '@/types';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [form, setForm] = useState<Partial<SiteSettings>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    getSiteSettings().then((s) => {
      if (s) { setSettings(s); setForm(s); }
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await updateSiteSettings(form);
      toast.success('Settings saved');
      getSiteSettings().then((s) => { if (s) setSettings(s); });
    } catch (err: any) { toast.error(err.message); }
    setIsSubmitting(false);
  };

  const handleLogoUpload = async (files: File[]) => {
    try {
      const file = files[0]; const ext = file.name.split('.').pop();
      const path = `settings/logo_${Date.now()}.${ext}`;
      await uploadFile(file, path);
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/school-uploads/${path}`;
      setForm({ ...form, school_logo_url: url }); toast.success('Logo uploaded');
    } catch { toast.error('Upload failed'); }
  };

  if (!settings) return <div className="text-center py-16 text-gray-500">Loading settings...</div>;

  return (
    <AdminForm title="Site Settings" onSubmit={handleSubmit} onCancel={() => {}} isSubmitting={isSubmitting} submitLabel="Save Settings">
      {/* School Info */}
      <h3 className="text-md font-semibold text-gray-800 border-b pb-2">School Information</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
          <input type="text" value={form.school_name || ''} onChange={(e) => setForm({ ...form, school_name: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Motto</label>
          <input type="text" value={form.school_motto || ''} onChange={(e) => setForm({ ...form, school_motto: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input type="text" value={form.school_phone || ''} onChange={(e) => setForm({ ...form, school_phone: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" value={form.school_email || ''} onChange={(e) => setForm({ ...form, school_email: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
          <input type="text" value={form.school_whatsapp || ''} onChange={(e) => setForm({ ...form, school_whatsapp: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <input type="text" value={form.school_address || ''} onChange={(e) => setForm({ ...form, school_address: e.target.value })} className="input-field" /></div>
      </div>
      <div><label className="block text-sm font-medium text-gray-700 mb-1">About School</label>
        <textarea value={form.school_about || ''} onChange={(e) => setForm({ ...form, school_about: e.target.value })} className="input-field min-h-[100px] resize-none" /></div>

      {/* Social Links */}
      <h3 className="text-md font-semibold text-gray-800 border-b pb-2 mt-6">Social Media</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Facebook</label>
          <input type="text" value={form.school_facebook || ''} onChange={(e) => setForm({ ...form, school_facebook: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Instagram</label>
          <input type="text" value={form.school_instagram || ''} onChange={(e) => setForm({ ...form, school_instagram: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">YouTube</label>
          <input type="text" value={form.school_youtube || ''} onChange={(e) => setForm({ ...form, school_youtube: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Twitter</label>
          <input type="text" value={form.school_twitter || ''} onChange={(e) => setForm({ ...form, school_twitter: e.target.value })} className="input-field" /></div>
      </div>

      {/* Principal */}
      <h3 className="text-md font-semibold text-gray-800 border-b pb-2 mt-6">Principal</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Principal Name</label>
          <input type="text" value={form.principal_name || ''} onChange={(e) => setForm({ ...form, principal_name: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Principal Photo URL</label>
          <input type="text" value={form.principal_photo_url || ''} onChange={(e) => setForm({ ...form, principal_photo_url: e.target.value })} className="input-field" /></div>
      </div>
      <div><label className="block text-sm font-medium text-gray-700 mb-1">Principal Message</label>
        <textarea value={form.principal_message || ''} onChange={(e) => setForm({ ...form, principal_message: e.target.value })} className="input-field min-h-[80px] resize-none" /></div>

      {/* Counters */}
      <h3 className="text-md font-semibold text-gray-800 border-b pb-2 mt-6">Homepage Counters</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Students</label>
          <input type="number" value={form.counter_students || 0} onChange={(e) => setForm({ ...form, counter_students: Number(e.target.value) })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Teachers</label>
          <input type="number" value={form.counter_teachers || 0} onChange={(e) => setForm({ ...form, counter_teachers: Number(e.target.value) })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Years of Excellence</label>
          <input type="number" value={form.counter_years || 0} onChange={(e) => setForm({ ...form, counter_years: Number(e.target.value) })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Board Results %</label>
          <input type="number" value={form.counter_results || 0} onChange={(e) => setForm({ ...form, counter_results: Number(e.target.value) })} className="input-field" /></div>
      </div>

      {/* Logo */}
      <h3 className="text-md font-semibold text-gray-800 border-b pb-2 mt-6">Logo</h3>
      <FileUpload onUpload={handleLogoUpload} />
      {form.school_logo_url && <img src={form.school_logo_url} alt="Logo" className="w-16 h-16 rounded-full object-cover mt-2" />}

      {/* Announcement */}
      <h3 className="text-md font-semibold text-gray-800 border-b pb-2 mt-6">Announcement Bar</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Announcement Text</label>
          <input type="text" value={form.announcement_text || ''} onChange={(e) => setForm({ ...form, announcement_text: e.target.value })} className="input-field" /></div>
        <div className="flex items-end">
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.announcement_active || false} onChange={(e) => setForm({ ...form, announcement_active: e.target.checked })} /><span className="text-sm">Show Announcement</span></label>
        </div>
      </div>

      {/* Popup */}
      <h3 className="text-md font-semibold text-gray-800 border-b pb-2 mt-6">Admission Popup</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Popup Title</label>
          <input type="text" value={form.popup_title || ''} onChange={(e) => setForm({ ...form, popup_title: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Popup Subtitle</label>
          <input type="text" value={form.popup_subtitle || ''} onChange={(e) => setForm({ ...form, popup_subtitle: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Features (comma separated)</label>
          <input type="text" value={form.popup_features || ''} onChange={(e) => setForm({ ...form, popup_features: e.target.value })} className="input-field" /></div>
        <div className="flex items-end">
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.popup_active || false} onChange={(e) => setForm({ ...form, popup_active: e.target.checked })} /><span className="text-sm">Show Popup</span></label>
        </div>
      </div>

      {/* SEO */}
      <h3 className="text-md font-semibold text-gray-800 border-b pb-2 mt-6">SEO</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
          <input type="text" value={form.meta_title || ''} onChange={(e) => setForm({ ...form, meta_title: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Meta Keywords</label>
          <input type="text" value={form.meta_keywords || ''} onChange={(e) => setForm({ ...form, meta_keywords: e.target.value })} className="input-field" /></div>
      </div>
      <div><label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
        <textarea value={form.meta_description || ''} onChange={(e) => setForm({ ...form, meta_description: e.target.value })} className="input-field min-h-[60px] resize-none" /></div>
    </AdminForm>
  );
}
