'use client';

import React, { useEffect, useState } from 'react';
import AdminForm from '@/components/admin/AdminForm';
import { getPlusTwoScience, updatePlusTwoScience } from '@/lib/api';
import type { PlusTwoScience } from '@/types';
import toast from 'react-hot-toast';

export default function AdminPlusTwoSciencePage() {
  const [data, setData] = useState<PlusTwoScience | null>(null);
  const [form, setForm] = useState({
    title: '', subtitle: '', description: '', eligibility: '', seat_capacity: 120,
    subject_combinations: '', hostel_info: '', image_url: '', apply_link: '', is_active: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    getPlusTwoScience().then((d) => {
      if (d) {
        setData(d);
        setForm({
          title: d.title, subtitle: d.subtitle || '', description: d.description || '',
          eligibility: d.eligibility || '', seat_capacity: d.seat_capacity,
          subject_combinations: d.subject_combinations || '', hostel_info: d.hostel_info || '',
          image_url: d.image_url || '', apply_link: d.apply_link || '', is_active: d.is_active,
        });
      }
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;
    setIsSubmitting(true);
    try {
      await updatePlusTwoScience(data.id, form);
      toast.success('Updated successfully');
    } catch (err: any) { toast.error(err.message); }
    setIsSubmitting(false);
  };

  if (!data) return <div className="text-center py-16 text-gray-500">Loading...</div>;

  return (
    <AdminForm title="Edit +2 Science Section" onSubmit={handleSubmit} onCancel={() => {}} isSubmitting={isSubmitting} submitLabel="Update">
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
          <input type="text" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} className="input-field" /></div>
      </div>
      <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[100px] resize-none" /></div>
      <div><label className="block text-sm font-medium text-gray-700 mb-1">Eligibility Criteria</label>
        <textarea value={form.eligibility} onChange={(e) => setForm({ ...form, eligibility: e.target.value })} className="input-field min-h-[60px] resize-none" /></div>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Seat Capacity</label>
          <input type="number" value={form.seat_capacity} onChange={(e) => setForm({ ...form, seat_capacity: Number(e.target.value) })} className="input-field" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Apply Link</label>
          <input type="text" value={form.apply_link} onChange={(e) => setForm({ ...form, apply_link: e.target.value })} className="input-field" /></div>
      </div>
      <div><label className="block text-sm font-medium text-gray-700 mb-1">Subject Combinations (semicolon separated)</label>
        <input type="text" value={form.subject_combinations} onChange={(e) => setForm({ ...form, subject_combinations: e.target.value })} className="input-field" placeholder="PCM; PCB; PCMB" /></div>
      <div><label className="block text-sm font-medium text-gray-700 mb-1">Hostel Information</label>
        <textarea value={form.hostel_info} onChange={(e) => setForm({ ...form, hostel_info: e.target.value })} className="input-field min-h-[60px] resize-none" /></div>
      <div><label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
        <input type="text" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="input-field" /></div>
      <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /><span className="text-sm">Active</span></label>
    </AdminForm>
  );
}
