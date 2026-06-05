import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    admission: 'bg-blue-100 text-blue-800',
    examination: 'bg-purple-100 text-purple-800',
    holiday: 'bg-green-100 text-green-800',
    circular: 'bg-orange-100 text-orange-800',
    urgent: 'bg-red-100 text-red-800',
    general: 'bg-gray-100 text-gray-800',
    academic: 'bg-blue-100 text-blue-800',
    olympiad: 'bg-yellow-100 text-yellow-800',
    sports: 'bg-green-100 text-green-800',
    scholarship: 'bg-purple-100 text-purple-800',
    competition: 'bg-orange-100 text-orange-800',
  };
  return colors[category] || 'bg-gray-100 text-gray-800';
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    reviewed: 'bg-blue-100 text-blue-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    new: 'bg-blue-100 text-blue-800',
    read: 'bg-yellow-100 text-yellow-800',
    replied: 'bg-green-100 text-green-800',
    archived: 'bg-gray-100 text-gray-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

export function getStorageUrl(path: string): string {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${supabaseUrl}/storage/v1/object/public/school-uploads/${path}`;
}

export const CLASS_OPTIONS = [
  'Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3',
  'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8',
  'Class 9', 'Class 10', 'Class 11 (Science)', 'Class 11 (Arts)',
  'Class 11 (Commerce)', 'Class 12 (Science)', 'Class 12 (Arts)',
  'Class 12 (Commerce)',
];

export const GALLERY_CATEGORIES = [
  { value: 'annual_function', label: 'Annual Function' },
  { value: 'sports_day', label: 'Sports Day' },
  { value: 'saraswati_puja', label: 'Saraswati Puja' },
  { value: 'independence_day', label: 'Independence Day' },
  { value: 'republic_day', label: 'Republic Day' },
  { value: 'science_exhibition', label: 'Science Exhibition' },
  { value: 'campus_life', label: 'Campus Life' },
  { value: 'other', label: 'Other' },
];
