'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Image } from 'lucide-react';
import { getPublicEvents } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import type { SchoolEvent } from '@/types';

export default function EventsPage() {
  const [events, setEvents] = useState<SchoolEvent[]>([]);

  useEffect(() => { getPublicEvents().then(setEvents); }, []);

  const upcoming = events.filter((e) => new Date(e.event_date) >= new Date());
  const past = events.filter((e) => new Date(e.event_date) < new Date());

  return (
    <div>
      <section className="gradient-primary py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Events</h1>
            <p className="text-white/80 text-lg">Explore our school events and activities</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          {upcoming.length > 0 && (
            <>
              <h2 className="text-2xl font-heading font-bold text-school-navy mb-6">Upcoming Events</h2>
              <div className="space-y-4 mb-12">
                {upcoming.map((event, i) => (
                  <motion.div key={event.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card flex overflow-hidden">
                    <div className="w-28 shrink-0 gradient-primary flex flex-col items-center justify-center text-white p-3">
                      <span className="text-3xl font-bold">{new Date(event.event_date).getDate()}</span>
                      <span className="text-xs uppercase">{new Date(event.event_date).toLocaleString('en-IN', { month: 'short' })}</span>
                      <span className="text-xs">{new Date(event.event_date).getFullYear()}</span>
                    </div>
                    <div className="p-5 flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">{event.description}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        {event.time && <span className="flex items-center gap-1"><Clock size={12} />{event.time}</span>}
                        {event.venue && <span className="flex items-center gap-1"><MapPin size={12} />{event.venue}</span>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}

          {past.length > 0 && (
            <>
              <h2 className="text-2xl font-heading font-bold text-school-navy mb-6">Past Events</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {past.map((event, i) => (
                  <motion.div key={event.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card overflow-hidden">
                    {event.image_url && (
                      <div className="aspect-video relative overflow-hidden">
                        <img src={event.image_url} alt={event.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="text-xs text-gray-500 mb-2">{formatDate(event.event_date)}</div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-3">{event.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}

          {events.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <Calendar size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold">No Events Found</h3>
              <p className="mt-2">Events will appear here once added by admin.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
