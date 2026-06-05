'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import FileUpload from '@/components/ui/FileUpload';
import { getAdminEvents, createEvent, updateEvent, deleteEvent, uploadFile } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import type { SchoolEvent } from '@/types';
import toast from 'react-hot-toast';

const emptyForm = { title: '', description: '', event_date: '', end_date: '', time: '', venue: '', image_url: '', photo_urls: [] as string[], category: '', is_upcoming: true, is_active: true };

export default function AdminEventsPage() {
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<SchoolEvent | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => { getAdminEvents().then(setEvents); }, []);

  const handleAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const handleEdit = (item: SchoolEvent) => {
    setEditing(item);
    setForm({
      title: item.title,
      description: item.description,
      event_date: item.event_date,
      end_date: item.end_date || '',
      time: item.time || '',
      venue: item.venue || '',
      image_url: item.image_url || '',
      photo_urls: item.photo_urls || [],
      category: item.category || '',
      is_upcoming: item.is_upcoming,
      is_active: item.is_active,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editing) { await updateEvent(editing.id, form); toast.success('Updated'); }
      else { await createEvent(form as any); toast.success('Created'); }
      setShowForm(false); getAdminEvents().then(setEvents);
    } catch (err: any) { toast.error(err.message); }
    setIsSubmitting(false);
  };

  const handleDelete = async (item: SchoolEvent) => {
    if (!confirm('Delete?')) return;
    try { await deleteEvent(item.id); toast.success('Deleted'); getAdminEvents().then(setEvents); }
    catch (err: any) { toast.error(err.message); }
  };

  const handleImageUpload = async (files: File[]) => {
    try {
      const file = files[0]; const ext = file.name.split('.').pop();
      const path = `events/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
      await uploadFile(file, path);
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/school-uploads/${path}`;
      setForm({ ...form, image_url: url }); toast.success('Uploaded');
    } catch { toast.error('Upload failed'); }
  };

  const columns = [
    { key: 'title', label: 'Event', render: (e: SchoolEvent) => (
      <div className="flex items-center gap-3">
        {e.image_url && <img src={e.image_url} alt="" className="w-10 h-10 rounded-lg object-cover" />}
        <div><div className="font-medium text-gray-900">{e.title}</div><div className="text-xs text-gray-500">{formatDate(e.event_date)}</div></div>
      </div>
    )},
    { key: 'venue', label: 'Venue' },
    { key: 'is_upcoming', label: 'Upcoming', render: (e: SchoolEvent) => e.is_upcoming ? '✅' : '' },
    { key: 'is_active', label: 'Active', render: (e: SchoolEvent) => e.is_active ? '✅' : '❌' },
  ];

  return (
    <div>
      {showForm ? (
        <AdminForm title={editing ? 'Edit Event' : 'Add Event'} onSubmit={handleSubmit} onCancel={() => setShowForm(false)} isSubmitting={isSubmitting}>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
              <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Venue</label>
              <input type="text" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
              <input type="date" required value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input type="text" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="input-field" placeholder="e.g., 10:00 AM" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <input type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field" /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[100px] resize-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Event Image</label>
            <FileUpload onUpload={handleImageUpload} />
            {form.image_url && <img src={form.image_url} alt="" className="w-24 h-16 object-cover rounded-lg mt-2" />}</div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_upcoming} onChange={(e) => setForm({ ...form, is_upcoming: e.target.checked })} /><span className="text-sm">Upcoming</span></label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /><span className="text-sm">Active</span></label>
          </div>
        </AdminForm>
      ) : (
        <AdminDataTable title="Events" columns={columns} data={events} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} addLabel="Add Event" />
      )}
    </div>
  );
}
