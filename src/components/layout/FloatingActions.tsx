'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, FileDown, ChevronUp } from 'lucide-react';
import Link from 'next/link';
import type { SiteSettings } from '@/types';
import { getSiteSettings } from '@/lib/api';

export default function FloatingActions() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    getSiteSettings().then(setSettings);
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsapp = settings?.school_whatsapp || settings?.school_phone || '';
  const cleanWhatsapp = whatsapp.replace(/[^0-9]/g, '');

  return (
    <>
      {/* Floating Action Buttons - Right Side */}
      <div className="fixed right-4 bottom-6 z-40 flex flex-col gap-3">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="fab bg-gray-800 text-white hover:bg-gray-700"
            >
              <ChevronUp size={22} />
            </motion.button>
          )}
        </AnimatePresence>

        {cleanWhatsapp && (
          <a
            href={`https://wa.me/${cleanWhatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fab bg-green-500 text-white hover:bg-green-600"
            title="WhatsApp"
          >
            <MessageCircle size={22} />
          </a>
        )}

        {settings?.school_phone && (
          <a
            href={`tel:${settings.school_phone}`}
            className="fab bg-primary-600 text-white hover:bg-primary-700"
            title="Call Us"
          >
            <Phone size={22} />
          </a>
        )}

        <Link
          href="/downloads"
          className="fab bg-accent-500 text-white hover:bg-accent-600"
          title="Downloads"
        >
          <FileDown size={22} />
        </Link>
      </div>

      {/* Fixed Apply Now Button - Mobile Bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden">
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 py-3">
          <Link
            href="/admissions"
            className="btn-primary w-full text-center flex items-center justify-center gap-2"
          >
            Apply Now for 2026-27
          </Link>
        </div>
      </div>
    </>
  );
}
