'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Target, Eye, Heart, GraduationCap, Users, Award, BookOpen } from 'lucide-react';
import type { SiteSettings, FacultyMember } from '@/types';
import { getSiteSettings, getPublicFaculty } from '@/lib/api';

export default function AboutPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);

  useEffect(() => {
    getSiteSettings().then(setSettings);
    getPublicFaculty().then((data) => setFaculty(data.slice(0, 4)));
  }, []);

  const features = [
    { icon: GraduationCap, title: 'Academic Excellence', desc: 'Consistent board results above 95%' },
    { icon: Users, title: 'Expert Faculty', desc: `${settings?.counter_teachers || 120}+ experienced teachers` },
    { icon: Award, title: 'Award Winning', desc: 'Multiple state and national level achievements' },
    { icon: BookOpen, title: 'Holistic Development', desc: 'Focus on overall personality development' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">About Us</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Discover our legacy of excellence in education
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                <Building2 size={16} /> Our Story
              </div>
              <h2 className="text-3xl font-heading font-bold text-school-navy mb-6">
                {settings?.school_name || 'Our School'}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {settings?.school_about || 'Our school has been a beacon of educational excellence, shaping young minds and building future leaders for decades.'}
              </p>

              <div className="grid grid-cols-2 gap-4">
                {features.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div key={feat.title} className="p-4 bg-primary-50 rounded-xl">
                      <Icon size={24} className="text-primary-600 mb-2" />
                      <h4 className="font-semibold text-sm">{feat.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">{feat.desc}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              {settings?.principal_name && (
                <div className="bg-school-cream rounded-2xl p-8">
                  <h3 className="text-xl font-heading font-bold text-school-navy mb-4">Principal&apos;s Message</h3>
                  <div className="flex items-start gap-4 mb-4">
                    {settings.principal_photo_url && (
                      <img
                        src={settings.principal_photo_url}
                        alt={settings.principal_name}
                        className="w-20 h-20 rounded-full object-cover shrink-0"
                      />
                    )}
                    <div>
                      <h4 className="font-semibold text-school-navy">{settings.principal_name}</h4>
                      <p className="text-sm text-gray-500">Principal</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed italic">
                    &ldquo;{settings.principal_message || 'Education is the most powerful weapon which you can use to change the world.'}&rdquo;
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: 'Our Mission', color: 'bg-blue-500' },
              { icon: Eye, title: 'Our Vision', color: 'bg-green-500' },
              { icon: Heart, title: 'Our Values', color: 'bg-purple-500' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card p-8 text-center"
                >
                  <div className={`w-14 h-14 mx-auto mb-4 rounded-xl ${item.color} flex items-center justify-center`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-school-navy mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm">
                    To provide quality education that nurtures intellectual curiosity, fosters creativity, and develops responsible citizens.
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
