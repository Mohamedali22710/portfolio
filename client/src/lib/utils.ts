import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Resolve a root-relative path inside `public/` against Vite's `BASE_URL`
 * (e.g. `/portfolio/` on GitHub Pages, `/` during local dev).
 *
 * External URLs (`http://`, `https://`, protocol-relative `//`) and `data:`
 * URLs are returned untouched so they are never double-prefixed.
 */
export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path;

  const base = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';
  const normalized = path.startsWith('/') ? path.slice(1) : path;
  return base === '/' ? `/${normalized}` : `${base}/${normalized}`;
}

