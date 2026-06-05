'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import type { Testimonial } from '@/types';
import { getPublicTestimonials } from '@/lib/api';

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    getPublicTestimonials().then((data) => {
      setTestimonials(data.slice(0, 6));
    });
  }, []);

  if (testimonials.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Quote size={16} /> Testimonials
          </div>
          <h2 className="section-heading">What People Say</h2>
          <p className="section-subheading">Hear from our parents, students, and alumni</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-6 relative"
            >
              <Quote size={32} className="text-primary-100 mb-4" />
              <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-4">
                &ldquo;{item.testimonial}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden">
                  {item.photo_url ? (
                    <img src={item.photo_url} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-primary-600 font-semibold">{item.name.charAt(0)}</span>
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-500">
                    {item.designation || item.category?.charAt(0).toUpperCase() + item.category?.slice(1)}
                  </p>
                </div>
              </div>
              {item.rating && (
                <div className="flex items-center gap-0.5 mt-3">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      className={idx < item.rating! ? 'text-accent-400 fill-accent-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
