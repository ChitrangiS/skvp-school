'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import FileUpload from '@/components/ui/FileUpload';
import { getAdminResults, createResult, updateResult, deleteResult, uploadFile } from '@/lib/api';
import type { Result } from '@/types';
import toast from 'react-hot-toast';

const emptyForm = { student_name: '', roll_number: '', photo_url: '', class: '', stream: '', year: new Date().getFullYear(), percentage: 0, grade: '', total_marks: 0, subjects: [] as { name: string; marks: number }[], is_topper: false, rank: 0 };

export default function AdminResultsPage() {
  const [results, setResults] = useState<Result[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Result | null>(null);
  const [form, setForm] = useState(emptyForm as any);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = () => { getAdminResults().then(setResults); };
  useEffect(() => { loadData(); }, []);

  const handleAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const handleEdit = (item: Result) => {
    setEditing(item);
    setForm({ ...item });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editing) {
        await updateResult(editing.id, form);
        toast.success('Result updated');
      } else {
        await createResult(form);
        toast.success('Result added');
      }
      setShowForm(false);
      loadData();
    } catch (err: any) {
      toast.error(err.message || 'Failed');
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (item: Result) => {
    if (!confirm('Delete this result?')) return;
    try { await deleteResult(item.id); toast.success('Deleted'); loadData(); }
    catch (err: any) { toast.error(err.message); }
  };

  const handlePhotoUpload = async (files: File[]) => {
    try {
      const file = files[0];
      const ext = file.name.split('.').pop();
      const path = `results/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
      await uploadFile(file, path);
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/school-uploads/${path}`;
      setForm({ ...form, photo_url: url });
      toast.success('Photo uploaded');
    } catch (err: any) {
      toast.error('Upload failed');
    }
  };

  const columns = [
    { key: 'student_name', label: 'Student', render: (r: Result) => (
      <div className="flex items-center gap-2">
        {r.photo_url ? <img src={r.photo_url} alt="" className="w-8 h-8 rounded-full object-cover" /> :
          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-xs font-bold">{r.student_name.charAt(0)}</div>}
        <div>
          <div className="font-medium text-gray-900">{r.student_name}</div>
          <div className="text-xs text-gray-500">{r.roll_number}</div>
        </div>
      </div>
    )},
    { key: 'class', label: 'Class' },
    { key: 'year', label: 'Year' },
    { key: 'percentage', label: 'Percentage', render: (r: Result) => <span className="font-semibold text-primary-600">{r.percentage}%</span> },
    { key: 'grade', label: 'Grade' },
    { key: 'is_topper', label: 'Topper', render: (r: Result) => r.is_topper ? '🏆' : '' },
  ];

  return (
    <div>
      {showForm ? (
        <AdminForm title={editing ? 'Edit Result' : 'Add Result'} onSubmit={handleSubmit} onCancel={() => setShowForm(false)} isSubmitting={isSubmitting}>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student Name *</label>
              <input type="text" required value={form.student_name} onChange={(e) => setForm({ ...form, student_name: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number *</label>
              <input type="text" required value={form.roll_number} onChange={(e) => setForm({ ...form, roll_number: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class *</label>
              <input type="text" required value={form.class} onChange={(e) => setForm({ ...form, class: e.target.value })} className="input-field" placeholder="e.g., Class 10" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stream</label>
              <input type="text" value={form.stream} onChange={(e) => setForm({ ...form, stream: e.target.value })} className="input-field" placeholder="e.g., Science" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
              <input type="number" required value={form.year} onChange={(e) => setForm({ ...form, year: Number(e.target.value) })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Percentage *</label>
              <input type="number" step="0.01" required value={form.percentage} onChange={(e) => setForm({ ...form, percentage: Number(e.target.value) })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
              <input type="text" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} className="input-field" placeholder="e.g., A+" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Marks</label>
              <input type="number" value={form.total_marks} onChange={(e) => setForm({ ...form, total_marks: Number(e.target.value) })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rank</label>
              <input type="number" value={form.rank} onChange={(e) => setForm({ ...form, rank: Number(e.target.value) })} className="input-field" />
            </div>
            <div className="flex items-end gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_topper} onChange={(e) => setForm({ ...form, is_topper: e.target.checked })} />
                <span className="text-sm">Is Topper</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Student Photo</label>
            <FileUpload onUpload={handlePhotoUpload} accept={{ 'image/*': ['.png', '.jpg', '.jpeg'] }} label="Upload Photo" />
            {form.photo_url && <img src={form.photo_url} alt="Preview" className="w-16 h-16 rounded-full object-cover mt-2" />}
          </div>
        </AdminForm>
      ) : (
        <AdminDataTable title="Results" columns={columns} data={results} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} addLabel="Add Result" />
      )}
    </div>
  );
}
