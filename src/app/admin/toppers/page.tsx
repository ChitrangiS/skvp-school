'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import FileUpload from '@/components/ui/FileUpload';
import { getAdminToppers, createTopper, updateTopper, deleteTopper, uploadFile } from '@/lib/api';
import type { Topper } from '@/types';
import toast from 'react-hot-toast';

const emptyForm = { student_name: '', photo_url: '', stream: '', percentage: 0, year: new Date().getFullYear(), achievement: '', quote: '', is_featured: false, rank: 0, class: '', display_order: 0, is_active: true };

export default function AdminToppersPage() {
  const [toppers, setToppers] = useState<Topper[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Topper | null>(null);
  const [form, setForm] = useState(emptyForm as any);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => { getAdminToppers().then(setToppers); }, []);

  const handleAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const handleEdit = (item: Topper) => { setEditing(item); setForm({ ...item }); setShowForm(true); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editing) { await updateTopper(editing.id, form); toast.success('Updated'); }
      else { await createTopper(form); toast.success('Created'); }
      setShowForm(false); getAdminToppers().then(setToppers);
    } catch (err: any) { toast.error(err.message); }
    setIsSubmitting(false);
  };

  const handleDelete = async (item: Topper) => {
    if (!confirm('Delete?')) return;
    try { await deleteTopper(item.id); toast.success('Deleted'); getAdminToppers().then(setToppers); }
    catch (err: any) { toast.error(err.message); }
  };

  const handlePhotoUpload = async (files: File[]) => {
    try {
      const file = files[0]; const ext = file.name.split('.').pop();
      const path = `toppers/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
      await uploadFile(file, path);
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/school-uploads/${path}`;
      setForm({ ...form, photo_url: url }); toast.success('Uploaded');
    } catch { toast.error('Upload failed'); }
  };

  const columns = [
    { key: 'student_name', label: 'Name', render: (t: Topper) => (
      <div className="flex items-center gap-2">
        {t.photo_url ? <img src={t.photo_url} alt="" className="w-8 h-8 rounded-full object-cover" /> :
          <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center text-accent-600 text-xs font-bold">{t.student_name.charAt(0)}</div>}
        <span className="font-medium">{t.student_name}</span>
      </div>
    )},
    { key: 'stream', label: 'Stream' },
    { key: 'percentage', label: '%', render: (t: Topper) => <span className="font-semibold text-primary-600">{t.percentage}%</span> },
    { key: 'year', label: 'Year' },
    { key: 'is_featured', label: 'Featured', render: (t: Topper) => t.is_featured ? '⭐' : '' },
    { key: 'is_active', label: 'Active', render: (t: Topper) => t.is_active ? '✅' : '❌' },
  ];

  return (
    <div>
      {showForm ? (
        <AdminForm title={editing ? 'Edit Topper' : 'Add Topper'} onSubmit={handleSubmit} onCancel={() => setShowForm(false)} isSubmitting={isSubmitting}>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Student Name *</label>
              <input type="text" required value={form.student_name} onChange={(e) => setForm({ ...form, student_name: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Stream</label>
              <input type="text" value={form.stream} onChange={(e) => setForm({ ...form, stream: e.target.value })} className="input-field" placeholder="e.g., Science" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Percentage *</label>
              <input type="number" step="0.01" required value={form.percentage} onChange={(e) => setForm({ ...form, percentage: Number(e.target.value) })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
              <input type="number" required value={form.year} onChange={(e) => setForm({ ...form, year: Number(e.target.value) })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <input type="text" value={form.class} onChange={(e) => setForm({ ...form, class: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Rank</label>
              <input type="number" value={form.rank} onChange={(e) => setForm({ ...form, rank: Number(e.target.value) })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Achievement</label>
              <input type="text" value={form.achievement} onChange={(e) => setForm({ ...form, achievement: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
              <input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })} className="input-field" /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Quote</label>
            <textarea value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} className="input-field min-h-[60px] resize-none" /></div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /><span className="text-sm">Featured</span></label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /><span className="text-sm">Active</span></label>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Photo</label>
            <FileUpload onUpload={handlePhotoUpload} />
            {form.photo_url && <img src={form.photo_url} alt="" className="w-16 h-16 rounded-full object-cover mt-2" />}</div>
        </AdminForm>
      ) : (
        <AdminDataTable title="Toppers" columns={columns} data={toppers} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} addLabel="Add Topper" />
      )}
    </div>
  );
}
