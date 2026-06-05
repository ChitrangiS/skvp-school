'use client';

import React from 'react';
import { X, Save, Loader2 } from 'lucide-react';

interface AdminFormProps {
  title: string;
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export default function AdminForm({
  title,
  children,
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitLabel = 'Save',
}: AdminFormProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <button onClick={onCancel} className="p-1.5 rounded-lg hover:bg-gray-100">
          <X size={18} />
        </button>
      </div>
      <form onSubmit={onSubmit} className="p-6">
        <div className="space-y-5">{children}</div>
        <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
          <button type="button" onClick={onCancel} className="btn-ghost">Cancel</button>
          <button type="submit" disabled={isSubmitting} className="btn-primary gap-2">
            {isSubmitting ? (
              <><Loader2 size={16} className="animate-spin" /> Saving...</>
            ) : (
              <><Save size={16} /> {submitLabel}</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
