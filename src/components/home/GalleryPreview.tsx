'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { GalleryAlbum } from '@/types';
import { getPublicAlbums, getAlbumPhotos } from '@/lib/api';

export default function GalleryPreview() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      const albumsData = await getPublicAlbums();
      setAlbums(albumsData.slice(0, 4));
      if (albumsData.length > 0) {
        const photosData = await getAlbumPhotos(albumsData[0].id);
        setPhotos(photosData.slice(0, 8).map((p) => p.photo_url));
      }
    }
    load();
  }, []);

  if (photos.length === 0) return null;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Camera size={16} /> Gallery
          </div>
          <h2 className="section-heading">School Gallery</h2>
          <p className="section-subheading">Glimpses of our vibrant school life</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((url, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${
                i === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
              }`}
            >
              <img
                src={url}
                alt={`Gallery ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/gallery" className="btn-secondary gap-2 inline-flex">
            View Full Gallery <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
