'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import type { SiteSettings } from '@/types';
import { getSiteSettings } from '@/lib/api';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    getSiteSettings().then(setSettings);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    {
      label: 'About', href: '/about',
      children: [
        { label: 'About Us', href: '/about' },
        { label: 'Faculty', href: '/faculty' },
        { label: 'Achievements', href: '/achievements' },
      ],
    },
    { label: 'Admissions', href: '/admissions' },
    { label: '+2 Science', href: '/plus-two-science' },
    { label: 'Results', href: '/results' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Notices', href: '/notices' },
    { label: 'Events', href: '/events' },
    { label: 'Downloads', href: '/downloads' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-school-navy text-white text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-10">
          <div className="flex items-center gap-4">
            {settings?.school_phone && (
              <a href={`tel:${settings.school_phone}`} className="flex items-center gap-1.5 hover:text-accent-400 transition-colors">
                <Phone size={13} /> {settings.school_phone}
              </a>
            )}
            {settings?.school_email && (
              <a href={`mailto:${settings.school_email}`} className="flex items-center gap-1.5 hover:text-accent-400 transition-colors">
                <Mail size={13} /> {settings.school_email}
              </a>
            )}
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin/login" className="text-accent-400 hover:text-accent-300 transition-colors">
              Admin Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-white shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              {settings?.school_logo_url ? (
                <Image
                  src={settings.school_logo_url}
                  alt={settings.school_name || 'School'}
                  width={50}
                  height={50}
                  className="rounded-full"
                />
              ) : (
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {(settings?.school_name || 'S').charAt(0)}
                  </span>
                </div>
              )}
              <div>
                <h1 className="text-xl font-heading font-bold text-school-navy leading-tight">
                  {settings?.school_name || 'School Name'}
                </h1>
                <p className="text-xs text-accent-600 font-medium tracking-wider uppercase">
                  {settings?.school_motto || 'Excellence in Education'}
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600
                    transition-colors rounded-md hover:bg-primary-50 flex items-center gap-1"
                  >
                    {link.label}
                    {link.children && <ChevronDown size={14} />}
                  </Link>
                  {link.children && (
                    <AnimatePresence>
                      {activeDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 bg-white rounded-lg shadow-xl border border-gray-100 py-2 min-w-[180px]"
                        >
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
              <Link href="/admissions" className="btn-primary text-sm ml-2 !px-4 !py-2">
                Apply Now
              </Link>
            </nav>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-100 bg-white overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.label}>
                    <Link
                      href={link.href}
                      className="block px-4 py-2.5 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                    {link.children?.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block pl-8 pr-4 py-2 text-sm text-gray-600 hover:bg-primary-50 hover:text-primary-600 rounded-lg"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link
                  href="/admissions"
                  className="btn-primary w-full text-center mt-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Apply Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
