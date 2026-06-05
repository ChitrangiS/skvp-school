'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import FileUpload from '@/components/ui/FileUpload';
import { getAdminFaculty, createFaculty, updateFaculty, deleteFaculty, uploadFile } from '@/lib/api';
import type { FacultyMember } from '@/types';
import toast from 'react-hot-toast';

const emptyForm = { name: '', photo_url: '', qualification: '', subject: '', experience: '', designation: 'Teacher', email: '', phone: '', bio: '', display_order: 0, is_active: true };

export default function AdminFacultyPage() {
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<FacultyMember | null>(null);
  const [form, setForm] = useState(emptyForm as any);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => { getAdminFaculty().then(setFaculty); }, []);

  const handleAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const handleEdit = (item: FacultyMember) => { setEditing(item); setForm({ ...item }); setShowForm(true); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setIsSubmitting(true);
    try {
      if (editing) { await updateFaculty(editing.id, form); toast.success('Updated'); }
      else { await createFaculty(form); toast.success('Created'); }
      setShowForm(false); getAdminFaculty().then(setFaculty);
    } catch (err: any) { toast.error(err.message); }
    setIsSubmitting(false);
  };

  const handleDelete = async (item: FacultyMember) => {
    if (!confirm('Delete?')) return;
    try { await deleteFaculty(item.id); toast.success('Deleted'); getAdminFaculty().then(setFaculty); }
    catch (err: any) { toast.error(err.message); }
  };

  const handlePhotoUpload = async (files: File[]) => {
    try {
      const file = files[0]; const ext = file.name.split('.').pop();
      const path = `faculty/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
      await uploadFile(file, path);
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/school-uploads/${path}`;
      setForm({ ...form, photo_url: url }); toast.success('Uploaded');
    } catch { toast.error('Upload failed'); }
  };

  const columns = [
    { key: 'name', label: 'Name', render: (f: FacultyMember) => (
      <div className="flex items-center gap-2">
        {f.photo_url ? <img src={f.photo_url} alt="" className="w-8 h-8 rounded-full object-cover" /> :
          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-xs font-bold">{f.name.charAt(0)}</div>}
        <div><div className="font-medium text-gray-900">{f.name}</div><div className="text-xs text-gray-500">{f.designation}</div></div>
      </div>
    )},
    { key: 'subject', label: 'Subject' },
    { key: 'qualification', label: 'Qualification' },
    { key: 'is_active', label: 'Active', render: (f: FacultyMember) => f.is_active ? '✅' : '❌' },
  ];

  return (
    <div>
      {showForm ? (
        <AdminForm title={editing ? 'Edit Faculty' : 'Add Faculty'} onSubmit={handleSubmit} onCancel={() => setShowForm(false)} isSubmitting={isSubmitting}>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
              <input type="text" value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Qualification *</label>
              <input type="text" required value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
              <input type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
              <input type="text" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="input-field" placeholder="e.g., 10 years" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
              <input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })} className="input-field" /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
            <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="input-field min-h-[60px] resize-none" /></div>
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /><span className="text-sm">Active</span></label>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Photo</label>
            <FileUpload onUpload={handlePhotoUpload} />
            {form.photo_url && <img src={form.photo_url} alt="" className="w-16 h-16 rounded-full object-cover mt-2" />}</div>
        </AdminForm>
      ) : (
        <AdminDataTable title="Faculty" columns={columns} data={faculty} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} addLabel="Add Faculty" />
      )}
    </div>
  );
}
