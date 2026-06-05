'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, FlaskConical, BookOpen, Building2, Users, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { getPlusTwoScience } from '@/lib/api';
import type { PlusTwoScience } from '@/types';

export default function PlusTwoSciencePage() {
  const [data, setData] = useState<PlusTwoScience | null>(null);

  useEffect(() => { getPlusTwoScience().then(setData); }, []);

  const features = [
    { icon: BookOpen, title: 'Expert Faculty', desc: 'Highly qualified and experienced teachers' },
    { icon: FlaskConical, title: 'Modern Labs', desc: 'State-of-the-art science laboratories' },
    { icon: Building2, title: 'Hostel Facility', desc: 'Safe and comfortable hostel accommodation' },
    { icon: Users, title: 'Mentorship', desc: 'Personalized guidance and mentoring' },
  ];

  return (
    <div>
      <section className="gradient-primary py-24 relative overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-accent-300 text-sm font-medium mb-6">
              <GraduationCap size={16} /> Admissions Open 2026
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              {data?.title || '+2 Science Admission 2026'}
            </h1>
            <p className="text-xl text-white/80 mb-8">
              {data?.subtitle || 'Build Your Future With Us'}
            </p>
            <div className="flex gap-4">
              <Link href="/admissions" className="btn-gold text-lg !px-8 !py-4 gap-2">
                Apply Now <ArrowRight size={20} />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 text-white border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-heading font-bold text-school-navy mb-6">About the Program</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {data?.description || 'Our +2 Science stream offers world-class education with state-of-the-art laboratories and experienced faculty, preparing students for competitive exams and bright careers.'}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-primary-600">{data?.seat_capacity || 120}</div>
                  <div className="text-sm text-gray-500">Seats Available</div>
                </div>
                <div className="bg-accent-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-accent-600">98%+</div>
                  <div className="text-sm text-gray-500">Pass Rate</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <motion.div key={feat.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="card p-5 text-center">
                    <Icon size={28} className="text-primary-600 mx-auto mb-3" />
                    <h4 className="font-semibold text-sm">{feat.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{feat.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Eligibility */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-school-navy mb-4 flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" /> Eligibility
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {data?.eligibility || 'Students must have passed 10th standard with minimum 60% marks from a recognized board.'}
              </p>
            </div>
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-school-navy mb-4 flex items-center gap-2">
                <BookOpen size={20} className="text-blue-500" /> Subject Combinations
              </h3>
              <div className="space-y-2">
                {(data?.subject_combinations || 'Physics, Chemistry, Mathematics (PCM); Physics, Chemistry, Biology (PCB)').split(';').map((combo, i) => (
                  <div key={i} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                    {combo.trim()}
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-school-navy mb-4 flex items-center gap-2">
                <Building2 size={20} className="text-purple-500" /> Hostel
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {data?.hostel_info || 'Well-furnished hostel rooms with 24/7 electricity, Wi-Fi, mess facility, and warden supervision.'}
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/admissions" className="btn-primary text-lg !px-10 !py-4 gap-2 inline-flex">
              Apply for +2 Science <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
