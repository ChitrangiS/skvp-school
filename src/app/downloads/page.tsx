'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Filter } from 'lucide-react';
import { getPublicDownloads } from '@/lib/api';
import type { Download as DownloadType } from '@/types';

export default function DownloadsPage() {
  const [downloads, setDownloads] = useState<DownloadType[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => { getPublicDownloads().then(setDownloads); }, []);

  const categories = ['all', 'prospectus', 'admission_form', 'syllabus', 'holiday_list', 'circular'];
  const filtered = filter === 'all' ? downloads : downloads.filter((d) => d.category === filter);

  return (
    <div>
      <section className="gradient-primary py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Download Center</h1>
            <p className="text-white/80 text-lg">Download forms, prospectus, and more</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize ${
                  filter === cat ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All' : cat.replace('_', ' ')}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="card p-5 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
                  <FileText size={20} className="text-red-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  {item.description && <p className="text-sm text-gray-500 mt-0.5">{item.description}</p>}
                  <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                    <span className="capitalize">{item.category.replace('_', ' ')}</span>
                    {item.file_size && <span>• {item.file_size}</span>}
                  </div>
                </div>
                <a href={item.file_url} target="_blank" download
                  className="btn-primary !px-4 !py-2 text-sm shrink-0 flex items-center gap-2">
                  <Download size={14} /> Download
                </a>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <Download size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold">No Downloads Available</h3>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
