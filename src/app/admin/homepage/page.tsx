'use client';

import React, { useEffect, useState } from 'react';
import { Save, Loader2, Home, Settings } from 'lucide-react';
import { getHomepageSections, updateHomepageSection } from '@/lib/api';
import type { HomepageSection } from '@/types';
import toast from 'react-hot-toast';

export default function AdminHomepagePage() {
  const [sections, setSections] = useState<HomepageSection[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => { getHomepageSections().then(setSections); }, []);

  const toggleSection = async (section: HomepageSection) => {
    setIsSaving(true);
    try {
      const updated = await updateHomepageSection(section.section_name, { is_visible: !section.is_visible });
      setSections(sections.map((s) => s.section_name === section.section_name ? updated : s));
      toast.success(`${section.section_name} ${!section.is_visible ? 'shown' : 'hidden'}`);
    } catch (err: any) { toast.error(err.message); }
    setIsSaving(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-school-navy">Homepage Sections</h1>
          <p className="text-gray-500 text-sm mt-1">Toggle which sections appear on the homepage</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-100">
          {sections.map((section) => (
            <div key={section.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Home size={18} className="text-gray-400" />
                <div>
                  <h3 className="font-medium text-gray-900 capitalize">{section.section_name.replace(/_/g, ' ')}</h3>
                  <p className="text-xs text-gray-500">Order: {section.display_order}</p>
                </div>
              </div>
              <button
                onClick={() => toggleSection(section)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  section.is_visible ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  section.is_visible ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-4">Drag and drop ordering coming soon. Edit display_order in database for now.</p>
    </div>
  );
}
