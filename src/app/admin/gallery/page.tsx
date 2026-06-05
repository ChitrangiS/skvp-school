'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, Edit, Camera, Upload, X, ChevronLeft } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { getAdminAlbums, createAlbum, updateAlbum, deleteAlbum, uploadPhotos, deletePhoto, getAlbumPhotos, uploadFile } from '@/lib/api';
import { GALLERY_CATEGORIES } from '@/lib/utils';
import type { GalleryAlbum, GalleryPhoto } from '@/types';
import toast from 'react-hot-toast';

export default function AdminGalleryPage() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [showAlbumForm, setShowAlbumForm] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState<GalleryAlbum | null>(null);
  const [albumForm, setAlbumForm] = useState({ title: '', description: '', category: 'other', cover_image_url: '', is_active: true, display_order: 0 });
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadAlbums = () => { getAdminAlbums().then(setAlbums); };
  useEffect(() => { loadAlbums(); }, []);

  useEffect(() => {
    if (selectedAlbum) {
      getAlbumPhotos(selectedAlbum.id).then(setPhotos);
    }
  }, [selectedAlbum]);

  const handleAddAlbum = () => {
    setEditingAlbum(null);
    setAlbumForm({ title: '', description: '', category: 'other', cover_image_url: '', is_active: true, display_order: 0 });
    setShowAlbumForm(true);
  };

  const handleEditAlbum = (album: GalleryAlbum) => {
    setEditingAlbum(album);
    setAlbumForm({ title: album.title, description: album.description || '', category: album.category, cover_image_url: album.cover_image_url || '', is_active: album.is_active, display_order: album.display_order });
    setShowAlbumForm(true);
  };

  const handleAlbumSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingAlbum) { await updateAlbum(editingAlbum.id, albumForm); toast.success('Updated'); }
      else { await createAlbum(albumForm); toast.success('Album created'); }
      setShowAlbumForm(false); loadAlbums();
    } catch (err: any) { toast.error(err.message); }
    setIsSubmitting(false);
  };

  const handleDeleteAlbum = async (album: GalleryAlbum) => {
    if (!confirm('Delete album and all photos?')) return;
    try { await deleteAlbum(album.id); toast.success('Deleted'); loadAlbums(); }
    catch (err: any) { toast.error(err.message); }
  };

  const handlePhotoUpload = async (files: File[]) => {
    if (!selectedAlbum) return;
    setIsUploading(true);
    try {
      const photoData = [];
      for (const file of files) {
        const ext = file.name.split('.').pop();
        const path = `gallery/${selectedAlbum.id}/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
        await uploadFile(file, path);
        const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/school-uploads/${path}`;
        photoData.push({ album_id: selectedAlbum.id, photo_url: url, caption: '', display_order: 0 });
      }
      await uploadPhotos(selectedAlbum.id, photoData);
      toast.success(`${files.length} photo(s) uploaded`);
      getAlbumPhotos(selectedAlbum.id).then(setPhotos);
      // Update cover image if first photo
      if (!selectedAlbum.cover_image_url && photoData.length > 0) {
        await updateAlbum(selectedAlbum.id, { cover_image_url: photoData[0].photo_url });
      }
    } catch (err: any) { toast.error(err.message); }
    setIsUploading(false);
  };

  const handleDeletePhoto = async (photo: GalleryPhoto) => {
    if (!confirm('Delete photo?')) return;
    try { await deletePhoto(photo.id); toast.success('Deleted'); getAlbumPhotos(selectedAlbum!.id).then(setPhotos); }
    catch (err: any) { toast.error(err.message); }
  };

  const onDrop = useCallback((files: File[]) => {
    handlePhotoUpload(files);
  }, [selectedAlbum]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    disabled: isUploading || !selectedAlbum,
  });

  if (showAlbumForm) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold">{editingAlbum ? 'Edit Album' : 'Create Album'}</h2>
        </div>
        <form onSubmit={handleAlbumSubmit} className="p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Album Title *</label>
              <input type="text" required value={albumForm.title} onChange={(e) => setAlbumForm({ ...albumForm, title: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select value={albumForm.category} onChange={(e) => setAlbumForm({ ...albumForm, category: e.target.value })} className="input-field">
                {GALLERY_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={albumForm.description} onChange={(e) => setAlbumForm({ ...albumForm, description: e.target.value })} className="input-field min-h-[60px] resize-none" /></div>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Cover Image URL</label>
              <input type="text" value={albumForm.cover_image_url} onChange={(e) => setAlbumForm({ ...albumForm, cover_image_url: e.target.value })} className="input-field" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
              <input type="number" value={albumForm.display_order} onChange={(e) => setAlbumForm({ ...albumForm, display_order: Number(e.target.value) })} className="input-field" /></div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={albumForm.is_active} onChange={(e) => setAlbumForm({ ...albumForm, is_active: e.target.checked })} /><span className="text-sm">Active</span></label>
          <div className="flex gap-3 pt-4 border-t">
            <button type="button" onClick={() => setShowAlbumForm(false)} className="btn-ghost">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">{isSubmitting ? 'Saving...' : 'Save Album'}</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-school-navy">Photo Gallery</h1>
          <p className="text-gray-500 text-sm mt-1">Manage albums and photos</p>
        </div>
        {!selectedAlbum && (
          <button onClick={handleAddAlbum} className="btn-primary text-sm gap-1.5"><Plus size={16} /> Create Album</button>
        )}
      </div>

      {selectedAlbum ? (
        <div>
          <button onClick={() => { setSelectedAlbum(null); setPhotos([]); }}
            className="mb-4 flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm">
            <ChevronLeft size={16} /> Back to Albums
          </button>

          {/* Upload Area */}
          <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer mb-6 transition-all ${isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'}`}>
            <input {...getInputProps()} />
            <Upload size={32} className="mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-600">{isUploading ? 'Uploading...' : 'Drag & drop photos here or click to upload'}</p>
            <p className="text-xs text-gray-400 mt-1">Supports JPG, PNG, WebP</p>
          </div>

          {/* Photos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {photos.map((photo) => (
              <div key={photo.id} className="group relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                <img src={photo.photo_url} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <button onClick={() => handleDeletePhoto(photo)} className="opacity-0 group-hover:opacity-100 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {albums.map((album) => (
            <div key={album.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] relative overflow-hidden bg-gray-100 cursor-pointer" onClick={() => setSelectedAlbum(album)}>
                {album.cover_image_url ? (
                  <img src={album.cover_image_url} alt={album.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><Camera size={32} className="text-gray-400" /></div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">{album.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{album.photos?.[0]?.count || 0} photos</p>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => setSelectedAlbum(album)} className="btn-ghost text-xs !py-1.5">Manage Photos</button>
                  <button onClick={() => handleEditAlbum(album)} className="p-1.5 rounded-lg hover:bg-primary-50 text-primary-600"><Edit size={14} /></button>
                  <button onClick={() => handleDeleteAlbum(album)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
