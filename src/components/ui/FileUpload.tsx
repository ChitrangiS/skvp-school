'use client';

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onUpload: (files: File[]) => void;
  accept?: Record<string, string[]>;
  maxFiles?: number;
  maxSize?: number;
  isUploading?: boolean;
  preview?: string;
  onRemovePreview?: () => void;
  label?: string;
}

export default function FileUpload({
  onUpload,
  accept = { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
  maxFiles = 1,
  maxSize = 5 * 1024 * 1024,
  isUploading = false,
  preview,
  onRemovePreview,
  label = 'Upload Image',
}: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onUpload(acceptedFiles);
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxFiles,
    maxSize,
  });

  if (preview) {
    return (
      <div className="relative inline-block">
        <img
          src={preview}
          alt="Preview"
          className="w-32 h-32 object-cover rounded-lg border border-gray-200"
        />
        {onRemovePreview && (
          <button
            onClick={onRemovePreview}
            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
          >
            <X size={14} />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        'border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200',
        isDragActive
          ? 'border-primary-500 bg-primary-50'
          : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50',
        isUploading && 'opacity-50 cursor-not-allowed'
      )}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-2">
        {isUploading ? (
          <div className="w-8 h-8 border-3 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        ) : (
          <>
            <Upload size={32} className="text-gray-400" />
            <p className="text-sm font-medium text-gray-600">
              {isDragActive ? 'Drop files here' : label}
            </p>
            <p className="text-xs text-gray-400">
              Drag & drop or click to browse (Max {maxSize / 1024 / 1024}MB)
            </p>
          </>
        )}
      </div>
    </div>
  );
}
