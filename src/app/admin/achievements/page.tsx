'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import { getAdminAchievements, createAchievement, updateAchievement, deleteAchievement, uploadFile } from '@/lib/api';
import { formatDate, getCategoryColor } from '@/lib/utils';
import type { Achievement } from '@/types';
import FileUpload from '@/components/ui/FileUpload';
import toast from 'react-hot-toast';

const emptyForm = { title: '', description: '', category: 'academic' as Achievement['category'], date: '', image_url: '', student_name: '', is_active: true, display_order: 0 };

export default function AdminAchievementsPage() {
  const [items, setItems] = useState<Achievement[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Achievement | null>(null);
  const [form, setForm] = useState(emptyForm as any);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => { getAdminAchievements().then(setItems); }, []);

  const handleAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const handleEdit = (item: Achievement) => { setEditing(item); setForm({ ...item }); setShowForm(true); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setIsSubmitting(true);
    try {
      if (editing) { await updateAchievement(editing.id, form); toast.success('Updated'); }
      else { await createAchievement(form); toast.success('Created'); }
      setShowForm(false); getAdminAchievements().then(setItems);
    } catch (err: any) { toast.error(err.message); }
    setIsSubmitting(false);
  };

  const handleDelete = async (item: Achievement) => {
    if (!confirm('Delete?')) return;
    try { await deleteAchievement(item.id); toast.success('Deleted'); getAdminAchievements().then(setItems); }
    catch (err: any) { toast.error(err.message); }
  };

  const handleImageUpload = async (files: File[]) => {
    try {
      const file = files[0]; const ext = file.name.split('.').pop();
      const path = `achievements/${Date.now()}.${ext}`;
      await uploadFile(file, path);
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/school-uploads/${path}`;
      setForm({ ...form, image_url: url }); toast.success('Uploaded');
    } catch { toast.error('Upload failed'); }
  };

  const columns = [
    { key: 'title', label: 'Title', render: (a: Achievement) => (
      <div><div className="font-medium text-gray-900">{a.title}</div><div className="text-xs text-gray-500">{a.student_name}</div></div>
    )},
    { key: 'category', label: 'Category', render: (a: Achievement) => <span className={`badge ${getCategoryColor(a.category)}`}>{a.category}</span> },
    { key: 'date', label: 'Date', render: (a: Achievement) => a.date ? formatDate(a.date) : '' },
    { key: 'is_active', label: 'Active', render: (a: Achievement) => a.is_active ? '✅' : '❌' },
  ];

  return (
    <div>
      {showForm ? (
        <AdminForm title={editing ? 'Edit Achievement' : 'Add Achievement'} onSubmit={handleSubmit} onCancel={() => setShowForm(false)} isSubmitting={isSubmitting}>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
              <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                {['academic', 'olympiad', 'sports', 'scholarship', 'competition', 'other'].map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
              <input type="text" value={form.student_name} onChange={(e) => setForm({ ...form, student_name: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input-field" /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[80px] resize-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <FileUpload onUpload={handleImageUpload} /></div>
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /><span className="text-sm">Active</span></label>
        </AdminForm>
      ) : (
        <AdminDataTable title="Achievements" columns={columns} data={items} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} addLabel="Add Achievement" />
      )}
    </div>
  );
}
