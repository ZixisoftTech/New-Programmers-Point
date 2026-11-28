export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.API_INTERNAL_URL ||
  'http://localhost:5001/api/v1'
).replace(/\/+$/, '');

export const API_ORIGIN = API_BASE_URL.replace(/\/api\/v1\/?$/, '');

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://programmerspoint.in'
).replace(/\/+$/, '');

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

export function getUploadUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_ORIGIN}${normalizedPath}`;
}
