'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { logoutAdmin } from '@/lib/auth';
import {
  LayoutDashboard, GraduationCap, Megaphone, Award, Trophy, Camera,
  Calendar, Users, Star, Download, Settings, MessageSquare, UserCog,
  Home, LogOut, ChevronLeft, ChevronRight, BookOpen, Menu, X
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Admissions', href: '/admin/admissions', icon: GraduationCap },
  { label: 'Notices', href: '/admin/notices', icon: Megaphone },
  { label: 'Results', href: '/admin/results', icon: Award },
  { label: 'Toppers', href: '/admin/toppers', icon: Trophy },
  { label: 'Gallery', href: '/admin/gallery', icon: Camera },
  { label: 'Events', href: '/admin/events', icon: Calendar },
  { label: 'Faculty', href: '/admin/faculty', icon: Users },
  { label: 'Achievements', href: '/admin/achievements', icon: Star },
  { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
  { label: 'Downloads', href: '/admin/downloads', icon: Download },
  { label: '+2 Science', href: '/admin/plus-two-science', icon: BookOpen },
  { label: 'Homepage', href: '/admin/homepage', icon: Home },
  { label: 'Contacts', href: '/admin/contacts', icon: MessageSquare },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
  { label: 'Users', href: '/admin/users', icon: UserCog },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      router.push('/admin/login');
    } catch {}
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center shrink-0">
            <GraduationCap size={18} className="text-white" />
          </div>
          {!isCollapsed && (
            <span className="font-heading font-bold text-school-navy text-lg">Admin</span>
          )}
        </Link>
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="hidden lg:block p-1 hover:bg-gray-100 rounded">
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
        <button onClick={() => setIsMobileOpen(false)} className="lg:hidden p-1 hover:bg-gray-100 rounded">
          <X size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon size={20} className="shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
            <span className="text-primary-600 font-semibold text-sm">
              {user?.full_name?.charAt(0) || 'A'}
            </span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user?.full_name || 'Admin'}</p>
              <p className="text-xs text-gray-500 truncate">{user?.role || 'admin'}</p>
            </div>
          )}
        </div>
        <div className="mt-3 flex gap-2">
          <Link href="/" className="btn-ghost text-xs flex-1 flex items-center justify-center gap-1">
            <Home size={14} /> {!isCollapsed && 'View Site'}
          </Link>
          <button onClick={handleLogout} className="btn-ghost text-xs text-red-600 hover:bg-red-50 flex items-center gap-1">
            <LogOut size={14} /> {!isCollapsed && 'Logout'}
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center"
      >
        <Menu size={20} />
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-xl">
            <div className="flex flex-col h-full">
              <SidebarContent />
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-white border-r border-gray-200 transition-all duration-300 shrink-0 ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        <SidebarContent />
      </aside>
    </>
  );
}
