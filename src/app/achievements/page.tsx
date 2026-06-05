'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Medal, BookOpen, Star, Users } from 'lucide-react';
import { getPublicAchievements } from '@/lib/api';
import { formatDate, getCategoryColor } from '@/lib/utils';
import type { Achievement } from '@/types';

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => { getPublicAchievements().then(setAchievements); }, []);

  const categories = ['all', 'academic', 'olympiad', 'sports', 'scholarship', 'competition'];
  const filtered = filter === 'all' ? achievements : achievements.filter((a) => a.category === filter);

  const categoryIcons: Record<string, any> = {
    academic: BookOpen,
    olympiad: Star,
    sports: Trophy,
    scholarship: Award,
    competition: Medal,
    other: Award,
  };

  return (
    <div>
      <section className="gradient-primary py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Achievements</h1>
            <p className="text-white/80 text-lg">Celebrating excellence in every field</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors capitalize ${
                  filter === cat ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />
            {filtered.map((achievement, i) => {
              const Icon = categoryIcons[achievement.category] || Award;
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 mb-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="hidden md:block flex-1" />
                  <div className="absolute left-4 md:left-1/2 w-10 h-10 -translate-x-1/2 bg-primary-600 rounded-full flex items-center justify-center z-10">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div className="flex-1 ml-12 md:ml-0 card p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`badge ${getCategoryColor(achievement.category)}`}>
                        {achievement.category.charAt(0).toUpperCase() + achievement.category.slice(1)}
                      </span>
                      {achievement.date && (
                        <span className="text-xs text-gray-400">{formatDate(achievement.date)}</span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{achievement.title}</h3>
                    <p className="text-sm text-gray-600 mt-2">{achievement.description}</p>
                    {achievement.student_name && (
                      <p className="text-sm text-primary-600 font-medium mt-2">
                        By: {achievement.student_name}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <Award size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold">No Achievements Found</h3>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
