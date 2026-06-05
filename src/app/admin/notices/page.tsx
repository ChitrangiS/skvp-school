'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import FileUpload from '@/components/ui/FileUpload';
import { getAdminNotices, createNotice, updateNotice, deleteNotice, uploadFile } from '@/lib/api';
import { formatDate, getCategoryColor } from '@/lib/utils';
import type { Notice } from '@/types';
import toast from 'react-hot-toast';

const emptyForm = { title: '', description: '', category: 'general' as Notice['category'], is_active: true, is_pinned: false, published_date: new Date().toISOString().split('T')[0], attachment_url: '' };

export default function AdminNoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Notice | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = () => { getAdminNotices().then(setNotices); };
  useEffect(() => { loadData(); }, []);

  const handleAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const handleEdit = (item: Notice) => {
    setEditing(item);
    setForm({
      title: item.title, description: item.description, category: item.category,
      is_active: item.is_active, is_pinned: item.is_pinned, published_date: item.published_date,
      attachment_url: item.attachment_url || '',
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editing) {
        await updateNotice(editing.id, form);
        toast.success('Notice updated');
      } else {
        await createNotice({ ...form, created_by: undefined } as any);
        toast.success('Notice created');
      }
      setShowForm(false);
      loadData();
    } catch (err: any) {
      toast.error(err.message || 'Failed');
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (item: Notice) => {
    if (!confirm('Delete this notice?')) return;
    try { await deleteNotice(item.id); toast.success('Deleted'); loadData(); }
    catch (err: any) { toast.error(err.message); }
  };

  const columns = [
    { key: 'title', label: 'Title', render: (n: Notice) => (
      <div>
        <div className="font-medium text-gray-900">{n.title}</div>
        <div className="text-xs text-gray-500 line-clamp-1">{n.description}</div>
      </div>
    )},
    { key: 'category', label: 'Category', render: (n: Notice) => (
      <span className={`badge ${getCategoryColor(n.category)}`}>{n.category}</span>
    )},
    { key: 'is_pinned', label: 'Pinned', render: (n: Notice) => n.is_pinned ? '📌' : '' },
    { key: 'is_active', label: 'Status', render: (n: Notice) => (
      <span className={`badge ${n.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
        {n.is_active ? 'Active' : 'Inactive'}
      </span>
    )},
    { key: 'published_date', label: 'Date', render: (n: Notice) => formatDate(n.published_date) },
  ];

  return (
    <div>
      {showForm ? (
        <AdminForm
          title={editing ? 'Edit Notice' : 'Add Notice'}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
          isSubmitting={isSubmitting}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
              <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input-field" placeholder="Notice title" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as any })}
                className="input-field">
                {['admission', 'examination', 'holiday', 'circular', 'urgent', 'general'].map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field min-h-[100px] resize-none" placeholder="Notice description" />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Published Date</label>
              <input type="date" value={form.published_date} onChange={(e) => setForm({ ...form, published_date: e.target.value })}
                className="input-field" />
            </div>
            <div className="flex items-end gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
                <span className="text-sm">Active</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.is_pinned} onChange={(e) => setForm({ ...form, is_pinned: e.target.checked })} />
                <span className="text-sm">Pinned</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Attachment URL</label>
            <input type="text" value={form.attachment_url} onChange={(e) => setForm({ ...form, attachment_url: e.target.value })}
              className="input-field" placeholder="PDF attachment URL" />
          </div>
        </AdminForm>
      ) : (
        <AdminDataTable
          title="Notices"
          columns={columns}
          data={notices}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          addLabel="Add Notice"
        />
      )}
    </div>
  );
}
