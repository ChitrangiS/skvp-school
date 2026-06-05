'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Megaphone, Camera, Calendar, Users, Star, MessageSquare, Download, Award, Trophy, TrendingUp, Clock } from 'lucide-react';
import { getDashboardStats } from '@/lib/api';
import type { DashboardStats } from '@/types';

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    getDashboardStats().then(setStats);
  }, []);

  const statCards = [
    { label: 'Total Admissions', value: stats?.total_admissions || 0, icon: GraduationCap, color: 'from-blue-500 to-blue-600', pending: stats?.pending_admissions },
    { label: 'Active Notices', value: stats?.active_notices || 0, icon: Megaphone, color: 'from-amber-500 to-amber-600' },
    { label: 'Gallery Photos', value: stats?.total_photos || 0, icon: Camera, color: 'from-purple-500 to-purple-600' },
    { label: 'Active Events', value: stats?.active_events || 0, icon: Calendar, color: 'from-green-500 to-green-600' },
    { label: 'Faculty Members', value: stats?.active_faculty || 0, icon: Users, color: 'from-cyan-500 to-cyan-600' },
    { label: 'Achievements', value: stats?.active_achievements || 0, icon: Star, color: 'from-rose-500 to-rose-600' },
    { label: 'New Messages', value: stats?.new_messages || 0, icon: MessageSquare, color: 'from-teal-500 to-teal-600' },
    { label: 'Downloads', value: stats?.active_downloads || 0, icon: Download, color: 'from-orange-500 to-orange-600' },
    { label: 'Toppers', value: stats?.active_toppers || 0, icon: Trophy, color: 'from-accent-500 to-accent-600' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-heading font-bold text-school-navy">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here&apos;s an overview of your school website.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center mb-3`}>
                <Icon size={18} className="text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{card.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{card.label}</div>
              {card.pending !== undefined && card.pending > 0 && (
                <div className="text-xs text-amber-600 font-medium mt-1 flex items-center gap-1">
                  <Clock size={10} /> {card.pending} pending
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Add Notice', href: '/admin/notices', icon: Megaphone, color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
            { label: 'Add Faculty', href: '/admin/faculty', icon: Users, color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
            { label: 'Upload Photos', href: '/admin/gallery', icon: Camera, color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
            { label: 'Add Result', href: '/admin/results', icon: Award, color: 'bg-green-50 text-green-700 hover:bg-green-100' },
            { label: 'Add Topper', href: '/admin/toppers', icon: Trophy, color: 'bg-accent-50 text-accent-700 hover:bg-accent-100' },
            { label: 'Add Event', href: '/admin/events', icon: Calendar, color: 'bg-rose-50 text-rose-700 hover:bg-rose-100' },
            { label: 'Upload Download', href: '/admin/downloads', icon: Download, color: 'bg-teal-50 text-teal-700 hover:bg-teal-100' },
            { label: 'Site Settings', href: '/admin/settings', icon: TrendingUp, color: 'bg-gray-50 text-gray-700 hover:bg-gray-100' },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <a key={action.label} href={action.href}
                className={`flex items-center gap-3 p-4 rounded-xl font-medium text-sm transition-colors ${action.color}`}>
                <Icon size={20} />
                {action.label}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
