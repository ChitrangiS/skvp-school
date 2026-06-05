'use client';

import React, { useEffect, useState } from 'react';
import { Megaphone, X } from 'lucide-react';
import type { SiteSettings } from '@/types';
import { getSiteSettings } from '@/lib/api';

export default function AnnouncementBar() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    getSiteSettings().then(setSettings);
  }, []);

  if (!settings?.announcement_active || !settings?.announcement_text || isHidden) return null;

  return (
    <div className="bg-accent-500 text-white relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center h-10 gap-3">
          <Megaphone size={16} className="shrink-0" />
          <div className="ticker-wrapper flex-1">
            <span className="ticker-content text-sm font-medium">
              {settings.announcement_text} &nbsp;&nbsp; ★ &nbsp;&nbsp;
              {settings.announcement_text} &nbsp;&nbsp; ★ &nbsp;&nbsp;
              {settings.announcement_text} &nbsp;&nbsp; ★ &nbsp;&nbsp;
            </span>
          </div>
          <button
            onClick={() => setIsHidden(true)}
            className="shrink-0 p-1 hover:bg-accent-600 rounded transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
