'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import Modal from '@/components/ui/Modal';
import { getContactMessages, updateContactMessage } from '@/lib/api';
import { formatDate, getStatusColor } from '@/lib/utils';
import type { ContactMessage } from '@/types';
import toast from 'react-hot-toast';

export default function AdminContactsPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [reply, setReply] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => { getContactMessages().then(setMessages); }, []);

  const filtered = messages.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleReply = async () => {
    if (!selected || !reply) return;
    try {
      await updateContactMessage(selected.id, { status: 'replied', reply_message: reply, replied_at: new Date().toISOString() });
      toast.success('Reply sent');
      setShowModal(false);
      getContactMessages().then(setMessages);
    } catch (err: any) { toast.error(err.message); }
  };

  const handleMarkRead = async (msg: ContactMessage) => {
    try {
      await updateContactMessage(msg.id, { status: 'read' });
      getContactMessages().then(setMessages);
    } catch (err: any) { toast.error(err.message); }
  };

  const columns = [
    { key: 'name', label: 'From', render: (m: ContactMessage) => (
      <div><div className="font-medium text-gray-900">{m.name}</div><div className="text-xs text-gray-500">{m.email}</div></div>
    )},
    { key: 'subject', label: 'Subject' },
    { key: 'message', label: 'Message', render: (m: ContactMessage) => <span className="line-clamp-1 text-sm">{m.message}</span> },
    { key: 'status', label: 'Status', render: (m: ContactMessage) => <span className={`badge ${getStatusColor(m.status)}`}>{m.status}</span> },
    { key: 'created_at', label: 'Date', render: (m: ContactMessage) => formatDate(m.created_at) },
  ];

  return (
    <div>
      <AdminDataTable
        title="Contact Messages"
        columns={columns}
        data={filtered}
        searchValue={search}
        onSearch={setSearch}
        searchPlaceholder="Search by name or email..."
        onView={(item) => { setSelected(item); setReply(''); setShowModal(true); handleMarkRead(item); }}
      />

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Message Details" size="lg">
        {selected && (
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500">Name:</span> <strong>{selected.name}</strong></div>
              <div><span className="text-gray-500">Email:</span> <strong>{selected.email}</strong></div>
              <div><span className="text-gray-500">Phone:</span> <strong>{selected.phone || 'N/A'}</strong></div>
              <div><span className="text-gray-500">Date:</span> <strong>{formatDate(selected.created_at)}</strong></div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-1">Message</h4>
              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{selected.message}</p>
            </div>
            {selected.reply_message && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-1">Reply Sent</h4>
                <p className="text-sm text-gray-600 bg-green-50 p-3 rounded-lg">{selected.reply_message}</p>
              </div>
            )}
            {selected.status !== 'replied' && (
              <div className="pt-4 border-t">
                <label className="block text-sm font-medium text-gray-700 mb-1">Reply</label>
                <textarea value={reply} onChange={(e) => setReply(e.target.value)}
                  className="input-field min-h-[80px] resize-none" placeholder="Type your reply..." />
                <button onClick={handleReply} disabled={!reply} className="btn-primary mt-3 text-sm">
                  Send Reply
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
