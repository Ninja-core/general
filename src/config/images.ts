/** Public URL prefix for catalogue rasters. New files belong under public/images and ship as WebP. */
export const IMAGE_BASE_PATH = '/images';

/**
 * Build a public image URL.
 * Pass a path relative to /images, with or without the .webp suffix
 * (`attar/rose-attar-10ml` or `/images/attar/rose-attar-10ml.webp`).
 */
export function webpImage(file: string): string {
  let relative = file.trim().replace(/\\/g, '/');
  relative = relative.replace(/^https?:\/\/[^/]+/i, '');
  relative = relative.replace(/^\/?images\//, '').replace(/^\/+/, '');
  relative = relative.replace(/\.(png|jpe?g|webp|avif)$/i, '');
  return `${IMAGE_BASE_PATH}/${relative}.webp`;
}
