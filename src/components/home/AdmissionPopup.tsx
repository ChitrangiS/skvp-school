'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, GraduationCap, FlaskConical, Building2, Users } from 'lucide-react';
import Link from 'next/link';
import type { SiteSettings } from '@/types';
import { getSiteSettings } from '@/lib/api';
import { useFirstVisit } from '@/hooks/useAnimations';

export default function AdmissionPopup() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const { isFirstVisit, markShown } = useFirstVisit();
  const [show, setShow] = useState(false);

  useEffect(() => {
    getSiteSettings().then(setSettings);
  }, []);

  useEffect(() => {
    if (isFirstVisit && settings?.popup_active) {
      const timer = setTimeout(() => setShow(true), 5000);
      return () => clearTimeout(timer);
    }
  }, [isFirstVisit, settings?.popup_active]);

  const features = settings?.popup_features?.split(',') || [
    'Smart Classrooms',
    'Science Labs',
    'Hostel Facility',
    'Experienced Faculty',
  ];

  const featureIcons = [GraduationCap, FlaskConical, Building2, Users];

  const handleClose = () => {
    setShow(false);
    markShown();
  };

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
          >
            {/* Header gradient */}
            <div className="gradient-primary p-6 text-white text-center relative">
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X size={18} />
              </button>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                <GraduationCap size={32} />
              </div>
              <h2 className="text-2xl font-heading font-bold">
                {settings?.popup_title || 'ADMISSIONS OPEN 2026–27'}
              </h2>
              <p className="text-white/90 mt-2 text-lg font-medium">
                {settings?.popup_subtitle || 'Nursery to +2 Science'}
              </p>
            </div>

            {/* Features */}
            <div className="p-6">
              <div className="grid grid-cols-2 gap-3 mb-6">
                {features.map((feature, i) => {
                  const Icon = featureIcons[i % featureIcons.length];
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-3 bg-primary-50 rounded-lg text-primary-700"
                    >
                      <Icon size={18} className="shrink-0 text-primary-500" />
                      <span className="text-sm font-medium">{feature.trim()}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-3">
                <Link
                  href="/admissions"
                  onClick={handleClose}
                  className="btn-primary flex-1 text-center"
                >
                  {settings?.popup_button_text || 'Apply Now'}
                </Link>
                <Link
                  href="/contact"
                  onClick={handleClose}
                  className="btn-secondary flex-1 text-center"
                >
                  {settings?.popup_second_button_text || 'Contact Us'}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
