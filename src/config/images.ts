import type { SyntheticEvent } from 'react';

/** Public URL prefix for catalogue rasters. */
export const IMAGE_BASE_PATH = '/images';

export const IMAGE_PLACEHOLDER = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#F7F1E4"/><circle cx="50" cy="50" r="46" fill="none" stroke="#E8E1D3" stroke-width="2"/><path d="M50 67c-3-12-1-22 0-27 5 7 9 15 0 27Zm-3 1c-10-5-17-13-20-18 9 1 17 4 20 18Zm6 0c10-5 17-13 20-18-9 1-17 4-20 18Zm-3 9c-9 0-17-2-22-5 7-5 15-7 22-4 7-3 15-1 22 4-5 3-13 5-22 5Z" fill="#6F9277"/><path d="M39 82h22" stroke="#9C4221" stroke-width="2" stroke-linecap="round"/></svg>',
)}`;

const CATEGORY_IMAGE_PATHS: Record<string, string> = {
  'attar-itr': '/images/categories/attar-itr.webp',
  'dhoop-agarbatti': '/images/categories/dhoop-agarbatti.webp',
  'flowers-malas': '/images/categories/flowers-malas.webp',
  'dargah-essentials': '/images/categories/dargah-essentials.webp',
  'mandir-essentials': '/images/categories/mandir-essentials.webp',
  'pooja-kits': '/images/categories/pooja-kits.webp',
  'festival-specials': '/images/categories/festival-specials.webp',
  'gift-sets': '/images/categories/gift-sets.webp',
};

export function getCategoryImage(slug: string): string {
  return CATEGORY_IMAGE_PATHS[slug] || IMAGE_PLACEHOLDER;
}

export function handleImageError(event: SyntheticEvent<HTMLImageElement>): void {
  const image = event.currentTarget;
  const failedSource = image.currentSrc;
  if (image.dataset.fallbackFor === failedSource) return;

  image.dataset.fallbackFor = failedSource;
  image.src = IMAGE_PLACEHOLDER;
}

/**
 * Build a public image URL.
 * Pass a path relative to /images. An explicit image extension is preserved;
 * extensionless paths default to WebP.
 */
export function webpImage(file: string): string {
  let relative = file.trim().replace(/\\/g, '/');
  relative = relative.replace(/^https?:\/\/[^/]+/i, '');
  relative = relative.replace(/^\/?images\//, '').replace(/^\/+/, '');
  if (!/\.(png|jpe?g|webp|avif)$/i.test(relative)) {
    relative += '.webp';
  }
  return `${IMAGE_BASE_PATH}/${relative}`;
}
