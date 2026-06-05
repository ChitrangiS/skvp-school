'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import Modal from '@/components/ui/Modal';
import { getAdmissions, updateAdmission } from '@/lib/api';
import { formatDate, getStatusColor } from '@/lib/utils';
import type { Admission } from '@/types';
import toast from 'react-hot-toast';

export default function AdminAdmissionsPage() {
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Admission | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const loadData = () => { getAdmissions().then(setAdmissions); };
  useEffect(() => { loadData(); }, []);

  const filtered = admissions.filter((a) =>
    a.student_name.toLowerCase().includes(search.toLowerCase()) ||
    a.parent_name.toLowerCase().includes(search.toLowerCase()) ||
    a.mobile.includes(search)
  );

  const handleStatusUpdate = async (id: string, status: string, notes?: string) => {
    setIsUpdating(true);
    try {
      await updateAdmission(id, { status: status as any, notes });
      toast.success(`Application ${status}`);
      loadData();
      setShowModal(false);
    } catch (err: any) {
      toast.error(err.message || 'Failed to update');
    }
    setIsUpdating(false);
  };

  const exportCSV = () => {
    const headers = ['Student Name', 'Parent Name', 'Mobile', 'Email', 'Class', 'Status', 'Date'];
    const rows = admissions.map((a) => [a.student_name, a.parent_name, a.mobile, a.email, a.class_applying, a.status, a.created_at]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'admissions.csv';
    a.click();
  };

  const columns = [
    { key: 'student_name', label: 'Student Name', render: (a: Admission) => (
      <div>
        <div className="font-medium text-gray-900">{a.student_name}</div>
        <div className="text-xs text-gray-500">{a.parent_name}</div>
      </div>
    )},
    { key: 'mobile', label: 'Contact' },
    { key: 'class_applying', label: 'Class' },
    { key: 'status', label: 'Status', render: (a: Admission) => (
      <span className={`badge ${getStatusColor(a.status)}`}>{a.status}</span>
    )},
    { key: 'created_at', label: 'Date', render: (a: Admission) => formatDate(a.created_at) },
  ];

  return (
    <div>
      <AdminDataTable
        title="Admissions"
        columns={columns}
        data={filtered}
        searchValue={search}
        onSearch={setSearch}
        onExport={exportCSV}
        searchPlaceholder="Search by name or phone..."
        onView={(item) => { setSelected(item); setShowModal(true); }}
        onEdit={(item) => { setSelected(item); setShowModal(true); }}
      />

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Application Details" size="lg">
        {selected && (
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-gray-500">Student:</span> <strong>{selected.student_name}</strong></div>
              <div><span className="text-gray-500">Parent:</span> <strong>{selected.parent_name}</strong></div>
              <div><span className="text-gray-500">Mobile:</span> <strong>{selected.mobile}</strong></div>
              <div><span className="text-gray-500">Email:</span> <strong>{selected.email || 'N/A'}</strong></div>
              <div><span className="text-gray-500">Class:</span> <strong>{selected.class_applying}</strong></div>
              <div><span className="text-gray-500">Previous School:</span> <strong>{selected.previous_school || 'N/A'}</strong></div>
              <div className="col-span-2"><span className="text-gray-500">Address:</span> <strong>{selected.address || 'N/A'}</strong></div>
              <div><span className="text-gray-500">Date:</span> <strong>{formatDate(selected.created_at)}</strong></div>
              <div><span className="text-gray-500">Status:</span> <span className={`badge ${getStatusColor(selected.status)}`}>{selected.status}</span></div>
            </div>
            {selected.documents_urls && selected.documents_urls.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Documents</h4>
                <div className="space-y-1">
                  {selected.documents_urls.map((url, i) => (
                    <a key={i} href={url} target="_blank" className="text-primary-600 text-sm hover:underline block">
                      Document {i + 1}
                    </a>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-2 pt-4 border-t">
              {selected.status !== 'approved' && (
                <button onClick={() => handleStatusUpdate(selected.id, 'approved')} className="btn-primary text-sm !bg-green-600 hover:!bg-green-700">
                  Approve
                </button>
              )}
              {selected.status !== 'rejected' && (
                <button onClick={() => handleStatusUpdate(selected.id, 'rejected')} className="btn-primary text-sm !bg-red-600 hover:!bg-red-700">
                  Reject
                </button>
              )}
              {selected.status === 'pending' && (
                <button onClick={() => handleStatusUpdate(selected.id, 'reviewed')} className="btn-secondary text-sm">
                  Mark Reviewed
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
