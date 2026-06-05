'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';
import type { SiteSettings } from '@/types';
import { getSiteSettings } from '@/lib/api';
import { useEffect, useState } from 'react';

export default function Footer() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    getSiteSettings().then(setSettings);
  }, []);

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Admissions', href: '/admissions' },
    { label: '+2 Science', href: '/plus-two-science' },
    { label: 'Results', href: '/results' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Notices', href: '/notices' },
    { label: 'Downloads', href: '/downloads' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="bg-school-navy text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* School Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-white">
              {settings?.school_name || 'School Name'}
            </h3>
            <p className="text-accent-400 font-medium text-sm tracking-wider uppercase">
              {settings?.school_motto || 'Excellence in Education'}
            </p>
            {settings?.school_about && (
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-4">
                {settings.school_about}
              </p>
            )}
            <div className="flex items-center gap-3 pt-2">
              {settings?.school_facebook && (
                <a href={settings.school_facebook} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Facebook size={16} />
                </a>
              )}
              {settings?.school_instagram && (
                <a href={settings.school_instagram} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Instagram size={16} />
                </a>
              )}
              {settings?.school_youtube && (
                <a href={settings.school_youtube} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Youtube size={16} />
                </a>
              )}
              {settings?.school_twitter && (
                <a href={settings.school_twitter} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Twitter size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-accent-400">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-accent-500 rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-accent-400">Academics</h4>
            <ul className="space-y-3">
              {['Faculty', 'Results', 'Achievements', 'Events', 'Downloads', 'Notice Board'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-300 hover:text-white transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-accent-500 rounded-full" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-accent-400">Contact Us</h4>
            <ul className="space-y-4">
              {settings?.school_address && (
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-accent-400 shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm">{settings.school_address}</span>
                </li>
              )}
              {settings?.school_phone && (
                <li>
                  <a href={`tel:${settings.school_phone}`} className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors text-sm">
                    <Phone size={18} className="text-accent-400 shrink-0" />
                    {settings.school_phone}
                  </a>
                </li>
              )}
              {settings?.school_email && (
                <li>
                  <a href={`mailto:${settings.school_email}`} className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors text-sm">
                    <Mail size={18} className="text-accent-400 shrink-0" />
                    {settings.school_email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {settings?.school_name || 'School Name'}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <Link href="/admin/login" className="hover:text-white transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
