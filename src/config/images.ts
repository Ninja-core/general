/** Public URL prefix for catalogue rasters. */
export const IMAGE_BASE_PATH = '/images';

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
