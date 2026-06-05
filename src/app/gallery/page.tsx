'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X, Grid } from 'lucide-react';
import { getPublicAlbums, getAlbumPhotos } from '@/lib/api';
import { GALLERY_CATEGORIES } from '@/lib/utils';
import type { GalleryAlbum, GalleryPhoto } from '@/types';

export default function GalleryPage() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    getPublicAlbums().then(setAlbums);
  }, []);

  useEffect(() => {
    if (selectedAlbum) {
      getAlbumPhotos(selectedAlbum.id).then(setPhotos);
    }
  }, [selectedAlbum]);

  const filteredAlbums = filter === 'all' ? albums : albums.filter((a) => a.category === filter);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextPhoto = () => setLightboxIndex((prev) => (prev !== null ? (prev + 1) % photos.length : null));
  const prevPhoto = () => setLightboxIndex((prev) => (prev !== null ? (prev - 1 + photos.length) % photos.length : null));

  return (
    <div>
      <section className="gradient-primary py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Photo Gallery</h1>
            <p className="text-white/80 text-lg">Capturing moments of our school life</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Back button */}
          {selectedAlbum && (
            <button
              onClick={() => { setSelectedAlbum(null); setPhotos([]); }}
              className="mb-6 flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              <ChevronLeft size={20} /> Back to Albums
            </button>
          )}

          {!selectedAlbum ? (
            <>
              {/* Filters */}
              <div className="flex flex-wrap gap-2 mb-8">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    filter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                {GALLERY_CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setFilter(cat.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      filter === cat.value ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Albums Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredAlbums.map((album, i) => (
                  <motion.div
                    key={album.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="card cursor-pointer group"
                    onClick={() => setSelectedAlbum(album)}
                  >
                    <div className="aspect-[4/3] relative overflow-hidden">
                      {album.cover_image_url ? (
                        <img
                          src={album.cover_image_url}
                          alt={album.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                          <Camera size={40} className="text-gray-400" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                        <Grid size={32} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                        {album.photos?.[0]?.count || 0} photos
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900">{album.title}</h3>
                      {album.description && (
                        <p className="text-sm text-gray-500 mt-1 line-clamp-1">{album.description}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {filteredAlbums.length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <Camera size={48} className="mx-auto mb-4 text-gray-300" />
                  <h3 className="text-xl font-semibold">No Albums Found</h3>
                  <p className="mt-2">Gallery albums will appear here once added by admin.</p>
                </div>
              )}
            </>
          ) : (
            <>
              <h2 className="text-2xl font-heading font-bold text-school-navy mb-6">{selectedAlbum.title}</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {photos.map((photo, i) => (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="aspect-square rounded-xl overflow-hidden cursor-pointer group relative"
                    onClick={() => openLightbox(i)}
                  >
                    <img
                      src={photo.photo_url}
                      alt={photo.caption || `Photo ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && photos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} className="absolute top-4 right-4 text-white/80 hover:text-white z-10">
              <X size={32} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10">
              <ChevronLeft size={40} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10">
              <ChevronRight size={40} />
            </button>
            <img
              src={photos[lightboxIndex].photo_url}
              alt={photos[lightboxIndex].caption || ''}
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
