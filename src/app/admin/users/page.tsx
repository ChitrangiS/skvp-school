'use client';

import React, { useEffect, useState } from 'react';
import AdminDataTable from '@/components/admin/AdminDataTable';
import AdminForm from '@/components/admin/AdminForm';
import { getAdminUsers, updateUser } from '@/lib/api';
import { formatDate, getStatusColor } from '@/lib/utils';
import type { User } from '@/types';
import toast from 'react-hot-toast';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => { getAdminUsers().then(setUsers); }, []);

  const handleToggleActive = async (user: User) => {
    try {
      await updateUser(user.id, { is_active: !user.is_active });
      toast.success(`User ${user.is_active ? 'deactivated' : 'activated'}`);
      getAdminUsers().then(setUsers);
    } catch (err: any) { toast.error(err.message); }
  };

  const handleRoleChange = async (user: User, role: string) => {
    try {
      await updateUser(user.id, { role: role as any });
      toast.success('Role updated');
      getAdminUsers().then(setUsers);
    } catch (err: any) { toast.error(err.message); }
  };

  const columns = [
    { key: 'full_name', label: 'Name', render: (u: User) => (
      <div><div className="font-medium text-gray-900">{u.full_name}</div><div className="text-xs text-gray-500">{u.email}</div></div>
    )},
    { key: 'role', label: 'Role', render: (u: User) => (
      <select value={u.role} onChange={(e) => handleRoleChange(u, e.target.value)}
        className="text-xs border rounded px-2 py-1 bg-white">
        <option value="super_admin">Super Admin</option>
        <option value="school_admin">School Admin</option>
        <option value="teacher">Teacher</option>
      </select>
    )},
    { key: 'is_active', label: 'Status', render: (u: User) => (
      <span className={`badge ${u.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
        {u.is_active ? 'Active' : 'Inactive'}
      </span>
    )},
    { key: 'last_login', label: 'Last Login', render: (u: User) => u.last_login ? formatDate(u.last_login) : 'Never' },
  ];

  return (
    <div>
      <AdminDataTable
        title="User Management"
        columns={columns}
        data={users}
        onEdit={(item) => handleToggleActive(item)}
      />
      <p className="text-xs text-gray-400 mt-4">Note: To add new admin users, create them in Supabase Auth dashboard and add a corresponding entry in the users table.</p>
    </div>
  );
}
