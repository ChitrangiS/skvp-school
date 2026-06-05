'use client';

import React from 'react';
import { Search, Plus, Trash2, Edit, Eye, ChevronLeft, ChevronRight, FileDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Column {
  key: string;
  label: string;
  render?: (item: any) => React.ReactNode;
}

interface AdminDataTableProps {
  title: string;
  columns: Column[];
  data: any[];
  loading?: boolean;
  onAdd?: () => void;
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
  onView?: (item: any) => void;
  onExport?: () => void;
  addLabel?: string;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearch?: (value: string) => void;
}

export default function AdminDataTable({
  title,
  columns,
  data,
  loading = false,
  onAdd,
  onEdit,
  onDelete,
  onView,
  onExport,
  addLabel = 'Add New',
  searchPlaceholder = 'Search...',
  searchValue = '',
  onSearch,
}: AdminDataTableProps) {
  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-school-navy">{title}</h1>
          <p className="text-gray-500 text-sm mt-1">{data.length} total records</p>
        </div>
        <div className="flex items-center gap-2">
          {onExport && (
            <button onClick={onExport} className="btn-ghost text-sm flex items-center gap-1.5">
              <FileDown size={16} /> Export CSV
            </button>
          )}
          {onAdd && (
            <button onClick={onAdd} className="btn-primary text-sm flex items-center gap-1.5">
              <Plus size={16} /> {addLabel}
            </button>
          )}
        </div>
      </div>

      {/* Search */}
      {onSearch && (
        <div className="mb-4">
          <div className="relative max-w-sm">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearch(e.target.value)}
              className="input-field pl-10"
              placeholder={searchPlaceholder}
            />
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {columns.map((col) => (
                  <th key={col.key} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {col.label}
                  </th>
                ))}
                {(onEdit || onDelete || onView) && (
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-gray-500">
                    <div className="w-8 h-8 border-3 border-gray-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-2" />
                    Loading...
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-gray-500">
                    No records found
                  </td>
                </tr>
              ) : (
                data.map((item, index) => (
                  <tr key={item.id || index} className="hover:bg-gray-50 transition-colors">
                    {columns.map((col) => (
                      <td key={col.key} className="px-4 py-3 text-sm text-gray-700">
                        {col.render ? col.render(item) : item[col.key]}
                      </td>
                    ))}
                    {(onEdit || onDelete || onView) && (
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {onView && (
                            <button onClick={() => onView(item)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600" title="View">
                              <Eye size={16} />
                            </button>
                          )}
                          {onEdit && (
                            <button onClick={() => onEdit(item)} className="p-1.5 rounded-lg hover:bg-primary-50 text-primary-600" title="Edit">
                              <Edit size={16} />
                            </button>
                          )}
                          {onDelete && (
                            <button onClick={() => onDelete(item)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600" title="Delete">
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
