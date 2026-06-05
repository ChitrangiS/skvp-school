'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Users, Clock } from 'lucide-react';
import type { SiteSettings } from '@/types';
import { getSiteSettings } from '@/lib/api';
import { useCountUp } from '@/hooks/useAnimations';

export default function CountersSection() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  useEffect(() => { getSiteSettings().then(setSettings); }, []);

  const c1 = useCountUp(settings?.counter_students || 2500, 2000);
  const c2 = useCountUp(settings?.counter_teachers || 120, 2000);
  const c3 = useCountUp(settings?.counter_years || 25, 1500);
  const c4 = useCountUp(settings?.counter_results || 98, 2000);

  const items = [
    { label: 'Students', value: c1.count, icon: Users, suffix: '+', ref: c1.ref, color: 'from-blue-500 to-blue-600' },
    { label: 'Expert Teachers', value: c2.count, icon: BookOpen, suffix: '+', ref: c2.ref, color: 'from-green-500 to-green-600' },
    { label: 'Years of Excellence', value: c3.count, icon: Clock, suffix: '+', ref: c3.ref, color: 'from-purple-500 to-purple-600' },
    { label: 'Board Results', value: c4.count, icon: Award, suffix: '%', ref: c4.ref, color: 'from-amber-500 to-amber-600' },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6" ref={c1.ref}>
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                  <Icon size={24} className="text-white" />
                </div>
                <div className="text-3xl font-bold text-school-navy">
                  {item.value.toLocaleString()}{item.suffix}
                </div>
                <div className="text-sm text-gray-500 mt-1">{item.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
