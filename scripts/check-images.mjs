/**
 * Fail if a png/jpg/jpeg sits in the image folders outside the allowed exceptions.
 * With --refs, also fail when a raster path referenced from code or data is missing on disk.
 */
import { fileURLToPath } from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK_REFS = process.argv.includes('--refs');

const IMAGE_DIRS = ['public/images', 'src/assets'];
const RASTER_EXT = new Set(['.png', '.jpg', '.jpeg']);
const TEXT_EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.css', '.scss', '.html', '.json', '.md', '.xml']);
const SKIP_DIRS = new Set(['node_modules', 'dist', 'backup-images', '.git', 'scripts']);

function isAllowedRaster(filePath) {
  const base = path.basename(filePath).toLowerCase();
  if (base === 'favicon.ico') return true;
  if (base === 'og-share.png' || base === 'og-share.jpg' || base === 'og-share.jpeg') return true;
  if (/^apple-touch-icon(-\d+x\d+)?\.png$/.test(base)) return true;
  if (/^(favicon|icon|pwa|maskable|android-chrome|mstile)[-_]?(16|32|48|180|192|512)[^/]*\.png$/.test(base)) {
    return true;
  }
  return false;
}

async function walk(dir, predicate) {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const found = [];
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...(await walk(full, predicate)));
    } else if (predicate(full)) {
      found.push(full);
    }
  }
  return found;
}

async function collectTextFiles(dir) {
  return walk(dir, file => TEXT_EXT.has(path.extname(file).toLowerCase()));
}

function resolvePublicPath(urlPath) {
  const clean = urlPath.split('?')[0].split('#')[0];
  if (clean.startsWith('/')) {
    return path.join(ROOT, 'public', clean.replace(/^\//, ''));
  }
  return null;
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const errors = [];

  for (const rel of IMAGE_DIRS) {
    const dir = path.join(ROOT, rel);
    const rasters = await walk(dir, file => RASTER_EXT.has(path.extname(file).toLowerCase()));
    for (const file of rasters) {
      if (!isAllowedRaster(file)) {
        errors.push(`Disallowed ${path.extname(file)} image: ${path.relative(ROOT, file)}`);
      }
    }
  }

  const publicRoot = path.join(ROOT, 'public');
  let publicEntries = [];
  try {
    publicEntries = await fs.readdir(publicRoot, { withFileTypes: true });
  } catch {
    publicEntries = [];
  }
  for (const entry of publicEntries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!RASTER_EXT.has(ext) && ext !== '.ico') continue;
    const full = path.join(publicRoot, entry.name);
    if ((ext === '.ico' && entry.name.toLowerCase() === 'favicon.ico') || isAllowedRaster(full)) continue;
    if (RASTER_EXT.has(ext)) {
      errors.push(`Disallowed ${ext} image: ${path.relative(ROOT, full)}`);
    }
  }

  if (CHECK_REFS) {
    const textFiles = [
      ...(await collectTextFiles(path.join(ROOT, 'src'))),
      path.join(ROOT, 'index.html'),
      path.join(ROOT, 'README.md'),
      ...(await collectTextFiles(path.join(ROOT, 'public'))),
    ];
    const refRe = /['"`(](\/?[\w./-]+\.(?:png|jpe?g|webp|avif|ico))(?:\?[^'"`)]*)?['"`)]/gi;
    const seen = new Set();

    for (const file of textFiles) {
      let text;
      try {
        text = await fs.readFile(file, 'utf8');
      } catch {
        continue;
      }
      // Documentation samples are not shipped assets.
      if (path.basename(file).toLowerCase() === 'readme.md') continue;

      for (const match of text.matchAll(refRe)) {
        const urlPath = match[1];
        if (/^https?:/i.test(urlPath)) continue;
        const disk = resolvePublicPath(urlPath.startsWith('/') ? urlPath : `/${urlPath.replace(/^\.\//, '')}`);
        if (!disk) continue;
        const key = `${path.relative(ROOT, file)} -> ${urlPath}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (!(await fileExists(disk))) {
          errors.push(`Missing image for ${path.relative(ROOT, file)}: ${urlPath}`);
        }
      }
    }
  }

  if (errors.length) {
    console.error(`Image check failed (${errors.length}):`);
    for (const error of errors) console.error(` - ${error}`);
    process.exit(1);
  }

  console.log(CHECK_REFS ? 'Image formats and references OK.' : 'Image formats OK.');
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
