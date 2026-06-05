'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Topper } from '@/types';
import { getPublicToppers } from '@/lib/api';

export default function ToppersSection() {
  const [toppers, setToppers] = useState<Topper[]>([]);

  useEffect(() => {
    getPublicToppers().then((data) => {
      setToppers(data.slice(0, 6));
    });
  }, []);

  if (toppers.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-accent-100 text-accent-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Trophy size={16} /> Our Stars
          </div>
          <h2 className="section-heading">Our Toppers</h2>
          <p className="section-subheading">Celebrating the achievements of our brilliant students</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {toppers.map((topper, i) => (
            <motion.div
              key={topper.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`card p-6 text-center relative overflow-hidden ${
                topper.is_featured ? 'ring-2 ring-accent-400' : ''
              }`}
            >
              {topper.is_featured && (
                <div className="absolute top-3 right-3">
                  <Star size={20} className="text-accent-400 fill-accent-400" />
                </div>
              )}
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center overflow-hidden">
                {topper.photo_url ? (
                  <img src={topper.photo_url} alt={topper.student_name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-primary-600">
                    {topper.student_name.charAt(0)}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-semibold text-school-navy">{topper.student_name}</h3>
              <p className="text-sm text-gray-500 mt-1">{topper.stream || 'Science'}</p>
              <div className="mt-3 inline-flex items-center gap-1 bg-accent-50 text-accent-700 px-3 py-1.5 rounded-full text-sm font-bold">
                <Trophy size={14} /> {topper.percentage}%
              </div>
              {topper.achievement && (
                <p className="text-xs text-gray-500 mt-2">{topper.achievement}</p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/results" className="btn-secondary gap-2 inline-flex">
            View All Results <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
