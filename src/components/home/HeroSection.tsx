'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Play, BookOpen, Award, Users, Clock } from 'lucide-react';
import type { SiteSettings } from '@/types';
import { getSiteSettings } from '@/lib/api';
import { useCountUp } from '@/hooks/useAnimations';

export default function HeroSection() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    getSiteSettings().then(setSettings);
  }, []);

  const counter1 = useCountUp(settings?.counter_students || 2500, 2000);
  const counter2 = useCountUp(settings?.counter_teachers || 120, 2000);
  const counter3 = useCountUp(settings?.counter_years || 25, 1500);
  const counter4 = useCountUp(settings?.counter_results || 98, 2000);

  const counters = [
    { label: 'Students', value: counter1.count, icon: Users, suffix: '+', ref: counter1.ref },
    { label: 'Teachers', value: counter2.count, icon: BookOpen, suffix: '+', ref: counter2.ref },
    { label: 'Years of Excellence', value: counter3.count, icon: Clock, suffix: '+', ref: counter3.ref },
    { label: 'Board Results %', value: counter4.count, icon: Award, suffix: '%', ref: counter4.ref },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-primary" />
      <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-accent-300 text-sm font-medium mb-6">
              <Award size={16} />
              {settings?.school_motto || 'Excellence in Education'}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Welcome to{' '}
              <span className="text-accent-400">
                {settings?.school_name || 'Our School'}
              </span>
            </h1>

            <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-xl">
              {settings?.school_about?.substring(0, 200) ||
                'Nurturing young minds with excellence in education since decades. Join us for a brighter future.'}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/admissions"
                className="btn-gold text-lg !px-8 !py-4 gap-2"
              >
                Apply Now <ChevronRight size={20} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-4 text-white border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-200 text-lg"
              >
                <Play size={18} fill="white" /> Explore
              </Link>
            </div>
          </motion.div>

          {/* Right - Counters Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-6 text-center">
                Our Achievements in Numbers
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {counters.map((counter) => {
                  const Icon = counter.icon;
                  return (
                    <div
                      key={counter.label}
                      ref={counter.ref}
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 text-center border border-white/10"
                    >
                      <Icon size={28} className="text-accent-400 mx-auto mb-3" />
                      <div className="text-3xl font-bold text-white">
                        {counter.value.toLocaleString()}{counter.suffix}
                      </div>
                      <div className="text-sm text-white/70 mt-1">{counter.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 40C360 80 720 0 1080 40C1260 60 1380 80 1440 80V100H0V40Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
