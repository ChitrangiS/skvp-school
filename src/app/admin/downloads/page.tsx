'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import { getAdminDownloads, createDownload, updateDownload, deleteDownload, uploadFile } from '@/lib/api';
import type { Download } from '@/types';
import toast from 'react-hot-toast';

const emptyForm = { title: '', description: '', category: 'other', file_url: '', file_size: '', is_active: true };

export default function AdminDownloadsPage() {
  const [items, setItems] = useState<Download[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Download | null>(null);
  const [form, setForm] = useState(emptyForm as any);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => { getAdminDownloads().then(setItems); }, []);

  const handleAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const handleEdit = (item: Download) => { setEditing(item); setForm({ ...item }); setShowForm(true); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setIsSubmitting(true);
    try {
      if (editing) { await updateDownload(editing.id, form); toast.success('Updated'); }
      else { await createDownload(form); toast.success('Created'); }
      setShowForm(false); getAdminDownloads().then(setItems);
    } catch (err: any) { toast.error(err.message); }
    setIsSubmitting(false);
  };

  const handleDelete = async (item: Download) => {
    if (!confirm('Delete?')) return;
    try { await deleteDownload(item.id); toast.success('Deleted'); getAdminDownloads().then(setItems); }
    catch (err: any) { toast.error(err.message); }
  };

  const handleFileUpload = async (files: File[]) => {
    try {
      const file = files[0]; const ext = file.name.split('.').pop();
      const path = `downloads/${Date.now()}_${file.name}`;
      await uploadFile(file, path);
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/school-uploads/${path}`;
      const size = file.size < 1024 * 1024 ? `${(file.size / 1024).toFixed(0)} KB` : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
      setForm({ ...form, file_url: url, file_size: size }); toast.success('Uploaded');
    } catch { toast.error('Upload failed'); }
  };

  const columns = [
    { key: 'title', label: 'Title', render: (d: Download) => <div className="font-medium text-gray-900">{d.title}</div> },
    { key: 'category', label: 'Category', render: (d: Download) => <span className="badge bg-gray-100 text-gray-700 capitalize">{d.category.replace('_', ' ')}</span> },
    { key: 'file_size', label: 'Size' },
    { key: 'download_count', label: 'Downloads' },
    { key: 'is_active', label: 'Active', render: (d: Download) => d.is_active ? '✅' : '❌' },
  ];

  return (
    <div>
      {showForm ? (
        <AdminForm title={editing ? 'Edit Download' : 'Add Download'} onSubmit={handleSubmit} onCancel={() => setShowForm(false)} isSubmitting={isSubmitting}>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
              <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                {['prospectus', 'admission_form', 'syllabus', 'holiday_list', 'circular', 'other'].map((c) => (
                  <option key={c} value={c}>{c.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
                ))}
              </select></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[60px] resize-none" /></div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload File *</label>
            <div className="border-2 border-dashed rounded-xl p-6 text-center hover:border-primary-400 transition-colors">
              <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" onChange={async (e) => {
                if (e.target.files) await handleFileUpload(Array.from(e.target.files));
              }} className="hidden" id="file-upload" />
              <label htmlFor="file-upload" className="cursor-pointer">
                <p className="text-sm text-gray-500">{form.file_url ? '✅ File uploaded' : 'Click to upload file (PDF, DOC, XLS)'}</p>
              </label>
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /><span className="text-sm">Active</span></label>
        </AdminForm>
      ) : (
        <AdminDataTable title="Downloads" columns={columns} data={items} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} addLabel="Add Download" />
      )}
    </div>
  );
}
