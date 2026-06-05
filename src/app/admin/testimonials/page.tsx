'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import FileUpload from '@/components/ui/FileUpload';
import { getAdminTestimonials, createTestimonial, updateTestimonial, deleteTestimonial, uploadFile } from '@/lib/api';
import type { Testimonial } from '@/types';
import toast from 'react-hot-toast';

const emptyForm = { name: '', photo_url: '', designation: '', category: 'parent' as Testimonial['category'], testimonial: '', rating: 5, is_active: true, display_order: 0 };

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState(emptyForm as any);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => { getAdminTestimonials().then(setItems); }, []);

  const handleAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const handleEdit = (item: Testimonial) => { setEditing(item); setForm({ ...item }); setShowForm(true); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setIsSubmitting(true);
    try {
      if (editing) { await updateTestimonial(editing.id, form); toast.success('Updated'); }
      else { await createTestimonial(form); toast.success('Created'); }
      setShowForm(false); getAdminTestimonials().then(setItems);
    } catch (err: any) { toast.error(err.message); }
    setIsSubmitting(false);
  };

  const handleDelete = async (item: Testimonial) => {
    if (!confirm('Delete?')) return;
    try { await deleteTestimonial(item.id); toast.success('Deleted'); getAdminTestimonials().then(setItems); }
    catch (err: any) { toast.error(err.message); }
  };

  const handlePhotoUpload = async (files: File[]) => {
    try {
      const file = files[0]; const ext = file.name.split('.').pop();
      const path = `testimonials/${Date.now()}.${ext}`;
      await uploadFile(file, path);
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/school-uploads/${path}`;
      setForm({ ...form, photo_url: url }); toast.success('Uploaded');
    } catch { toast.error('Upload failed'); }
  };

  const columns = [
    { key: 'name', label: 'Name', render: (t: Testimonial) => (
      <div className="flex items-center gap-2">
        {t.photo_url ? <img src={t.photo_url} alt="" className="w-8 h-8 rounded-full object-cover" /> :
          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-xs font-bold">{t.name.charAt(0)}</div>}
        <div><div className="font-medium">{t.name}</div><div className="text-xs text-gray-500">{t.category}</div></div>
      </div>
    )},
    { key: 'testimonial', label: 'Testimonial', render: (t: Testimonial) => <span className="line-clamp-2 text-sm">{t.testimonial}</span> },
    { key: 'rating', label: 'Rating', render: (t: Testimonial) => '⭐'.repeat(t.rating || 0) },
    { key: 'is_active', label: 'Active', render: (t: Testimonial) => t.is_active ? '✅' : '❌' },
  ];

  return (
    <div>
      {showForm ? (
        <AdminForm title={editing ? 'Edit Testimonial' : 'Add Testimonial'} onSubmit={handleSubmit} onCancel={() => setShowForm(false)} isSubmitting={isSubmitting}>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                <option value="parent">Parent</option><option value="student">Student</option><option value="alumni">Alumni</option>
              </select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
              <input type="text" value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
              <input type="number" min="1" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} className="input-field" /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Testimonial *</label>
            <textarea required value={form.testimonial} onChange={(e) => setForm({ ...form, testimonial: e.target.value })} className="input-field min-h-[100px] resize-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Photo</label>
            <FileUpload onUpload={handlePhotoUpload} />
            {form.photo_url && <img src={form.photo_url} alt="" className="w-16 h-16 rounded-full object-cover mt-2" />}</div>
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /><span className="text-sm">Active</span></label>
        </AdminForm>
      ) : (
        <AdminDataTable title="Testimonials" columns={columns} data={items} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} addLabel="Add Testimonial" />
      )}
    </div>
  );
}
