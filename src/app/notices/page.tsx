'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Calendar, Download, Filter } from 'lucide-react';
import { getPublicNotices } from '@/lib/api';
import { formatDate, getCategoryColor } from '@/lib/utils';
import type { Notice } from '@/types';

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublicNotices().then((data) => { setNotices(data); setLoading(false); });
  }, []);

  const categories = ['all', 'admission', 'examination', 'holiday', 'circular', 'urgent', 'general'];
  const filtered = filter === 'all' ? notices : notices.filter((n) => n.category === filter);

  return (
    <div>
      <section className="gradient-primary py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Notice Board</h1>
            <p className="text-white/80 text-lg">Stay updated with all announcements</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize ${
                  filter === cat ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All Notices' : cat}
              </button>
            ))}
          </div>

          {/* Notices */}
          <div className="space-y-4">
            {filtered.map((notice, i) => (
              <motion.div
                key={notice.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`badge ${getCategoryColor(notice.category)}`}>
                        {notice.category.charAt(0).toUpperCase() + notice.category.slice(1)}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Calendar size={12} /> {formatDate(notice.published_date)}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{notice.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{notice.description}</p>
                    {notice.attachment_url && (
                      <a
                        href={notice.attachment_url}
                        target="_blank"
                        className="inline-flex items-center gap-1.5 text-primary-600 hover:text-primary-700 text-sm mt-3"
                      >
                        <Download size={14} /> Download Attachment
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && !loading && (
            <div className="text-center py-16 text-gray-500">
              <Megaphone size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold">No Notices Found</h3>
              <p className="mt-2">Notices will appear here once published by admin.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
