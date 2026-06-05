import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import FloatingActions from '@/components/layout/FloatingActions';
import AdmissionPopup from '@/components/home/AdmissionPopup';

export const metadata: Metadata = {
  title: 'School Name - Excellence in Education',
  description: 'A premier educational institution committed to academic excellence and holistic development.',
  keywords: 'school, education, CBSE, CHSE, admission, results, gallery',
  openGraph: {
    title: 'School Name - Excellence in Education',
    description: 'A premier educational institution committed to academic excellence.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased">
        <AnnouncementBar />
        <Header />
        <main className="min-h-screen pb-16 lg:pb-0">{children}</main>
        <Footer />
        <FloatingActions />
        <AdmissionPopup />
      </body>
    </html>
  );
}
