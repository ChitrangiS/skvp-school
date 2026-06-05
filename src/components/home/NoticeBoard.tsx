'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Calendar, Download, ArrowRight, Pin } from 'lucide-react';
import Link from 'next/link';
import type { Notice } from '@/types';
import { getPublicNotices } from '@/lib/api';
import { formatDate, getCategoryColor } from '@/lib/utils';

export default function NoticeBoard() {
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    getPublicNotices().then((data) => {
      setNotices(data.slice(0, 6));
    });
  }, []);

  if (notices.length === 0) return null;

  return (
    <section className="py-20 bg-school-cream">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Megaphone size={16} /> Latest Updates
          </div>
          <h2 className="section-heading">Notice Board</h2>
          <p className="section-subheading">Stay updated with the latest announcements</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notices.map((notice, i) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-6 relative"
            >
              {notice.is_pinned && (
                <Pin size={16} className="absolute top-4 right-4 text-accent-500" />
              )}
              <div className="flex items-center gap-2 mb-3">
                <span className={`badge ${getCategoryColor(notice.category)}`}>
                  {notice.category.charAt(0).toUpperCase() + notice.category.slice(1)}
                </span>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Calendar size={12} /> {formatDate(notice.published_date)}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {notice.title}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-3 mb-4">{notice.description}</p>
              <div className="flex items-center justify-between">
                {notice.attachment_url && (
                  <a
                    href={notice.attachment_url}
                    target="_blank"
                    className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
                  >
                    <Download size={14} /> Download
                  </a>
                )}
                <span className="text-xs text-gray-400">
                  {formatDate(notice.published_date)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/notices" className="btn-secondary gap-2 inline-flex">
            View All Notices <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
