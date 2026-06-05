'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, Clock } from 'lucide-react';
import Link from 'next/link';
import type { SchoolEvent } from '@/types';
import { getPublicEvents } from '@/lib/api';
import { formatDate } from '@/lib/utils';

export default function EventsSection() {
  const [events, setEvents] = useState<SchoolEvent[]>([]);

  useEffect(() => {
    getPublicEvents().then((data) => {
      setEvents(data.slice(0, 4));
    });
  }, []);

  if (events.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Calendar size={16} /> Upcoming Events
          </div>
          <h2 className="section-heading">Events & Activities</h2>
          <p className="section-subheading">Explore our exciting events and activities</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card flex overflow-hidden"
            >
              <div className="w-24 shrink-0 gradient-primary flex flex-col items-center justify-center text-white p-3">
                <span className="text-3xl font-bold">
                  {new Date(event.event_date).getDate()}
                </span>
                <span className="text-xs uppercase">
                  {new Date(event.event_date).toLocaleString('en-IN', { month: 'short' })}
                </span>
                <span className="text-xs">{new Date(event.event_date).getFullYear()}</span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">{event.description}</p>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  {event.time && (
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {event.time}
                    </span>
                  )}
                  {event.venue && (
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {event.venue}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/events" className="btn-secondary gap-2 inline-flex">
            View All Events <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
