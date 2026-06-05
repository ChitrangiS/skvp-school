'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, Phone } from 'lucide-react';
import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-20 gradient-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10" />
      <div className="absolute top-10 right-10 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-primary-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <GraduationCap size={32} className="text-accent-400" />
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Admissions Open for 2026-27
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Join our family of excellence. Limited seats available for Nursery to +2 Science.
            Apply now to secure your child&apos;s future.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/admissions" className="btn-gold text-lg !px-8 !py-4 gap-2">
              Apply Now <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 text-white border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all duration-200 text-lg"
            >
              <Phone size={18} /> Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
