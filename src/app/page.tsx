'use client';

import HeroSection from '@/components/home/HeroSection';
import CountersSection from '@/components/home/CountersSection';
import ToppersSection from '@/components/home/ToppersSection';
import NoticeBoard from '@/components/home/NoticeBoard';
import EventsSection from '@/components/home/EventsSection';
import GalleryPreview from '@/components/home/GalleryPreview';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <CountersSection />
      <ToppersSection />
      <NoticeBoard />
      <EventsSection />
      <GalleryPreview />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
