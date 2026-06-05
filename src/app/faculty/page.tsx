'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Mail, BookOpen, Award } from 'lucide-react';
import { getPublicFaculty } from '@/lib/api';
import type { FacultyMember } from '@/types';

export default function FacultyPage() {
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);

  useEffect(() => { getPublicFaculty().then(setFaculty); }, []);

  return (
    <div>
      <section className="gradient-primary py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Our Faculty</h1>
            <p className="text-white/80 text-lg">Meet our team of dedicated educators</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {faculty.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="card text-center group"
              >
                <div className="p-6">
                  <div className="w-28 h-28 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center overflow-hidden">
                    {member.photo_url ? (
                      <img src={member.photo_url} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-3xl font-bold text-primary-600">{member.name.charAt(0)}</span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-accent-600 text-sm font-medium mt-1">{member.designation}</p>
                  <div className="mt-4 space-y-2 text-sm text-gray-500">
                    <div className="flex items-center justify-center gap-2">
                      <BookOpen size={14} /> {member.subject}
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Award size={14} /> {member.qualification}
                    </div>
                    {member.experience && (
                      <div className="flex items-center justify-center gap-2">
                        <Users size={14} /> {member.experience} experience
                      </div>
                    )}
                  </div>
                  {member.bio && (
                    <p className="text-xs text-gray-400 mt-3 line-clamp-2">{member.bio}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {faculty.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <Users size={48} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold">Faculty List</h3>
              <p className="mt-2">Faculty members will appear here once added by admin.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
