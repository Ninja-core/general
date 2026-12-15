/**
 * Convert catalogue rasters to WebP.
 *
 * - png/jpg/jpeg -> sibling .webp (quality 82)
 * - product & category images: longest side <= 1200
 * - banners & hero: width <= 1920
 * - blog and other content: longest side <= 1200
 * - never upscale
 * - PNGs that actually use transparency are encoded lossless WebP
 * - existing .webp files are left alone unless they exceed 300 KB
 * - favicon, apple-touch-icon, PWA icons, and og-share.png stay as they are
 * - og-share also gets a JPEG sibling for social crawlers
 *
 * Pass --delete-originals to remove converted png/jpg/jpeg sources
 * (exceptions are never deleted).
 */
import { fileURLToPath } from 'node:url';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DELETE_ORIGINALS = process.argv.includes('--delete-originals');
const WEBP_RECOMPRESS_BYTES = 300 * 1024;

const SCAN_DIRS = ['public/images', 'src/assets']
  .map(dir => path.join(ROOT, dir))
  .filter(dir => existsSync(dir));

const RASTER = new Set(['.png', '.jpg', '.jpeg', '.webp']);

function isException(filePath) {
  const base = path.basename(filePath).toLowerCase();
  if (base === 'favicon.ico' || base === 'og-share.png' || base === 'og-share.jpg' || base === 'og-share.jpeg') {
    return true;
  }
  if (/^apple-touch-icon(-\d+x\d+)?\.png$/.test(base)) return true;
  if (/^(favicon|icon|pwa|maskable|android-chrome|mstile)[-_]?(16|32|48|180|192|512)[^/]*\.png$/.test(base)) {
    return true;
  }
  return false;
}

function kindFor(filePath) {
  const rel = filePath.split(path.sep).join('/');
  if (/\/(banners|hero)\//.test(rel)) return 'banner';
  return 'content';
}

async function walk(dir) {
  const found = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...(await walk(full)));
    } else if (RASTER.has(path.extname(entry.name).toLowerCase())) {
      found.push(full);
    }
  }
  return found;
}

async function usesTransparency(filePath) {
  const meta = await sharp(filePath, { failOn: 'none' }).metadata();
  if (!meta.hasAlpha) return false;
  const stats = await sharp(filePath, { failOn: 'none' }).stats();
  const alpha = stats.channels[stats.channels.length - 1];
  return Boolean(alpha && alpha.min < 255);
}

function resizeOptions(kind) {
  if (kind === 'banner') {
    return { width: 1920, withoutEnlargement: true };
  }
  return { width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true };
}

async function writeWebp(inputPath, outputPath, { lossless }) {
  const input = await fs.readFile(inputPath);
  let pipeline = sharp(input, { failOn: 'none' }).rotate().resize(resizeOptions(kindFor(inputPath)));
  pipeline = lossless
    ? pipeline.webp({ lossless: true, effort: 6, alphaQuality: 100 })
    : pipeline.webp({ quality: 82, effort: 6, alphaQuality: 100, smartSubsample: true });
  const buffer = await pipeline.toBuffer();
  await fs.writeFile(outputPath, buffer);
}

async function ensureOgJpeg(pngPath) {
  const jpgPath = path.join(path.dirname(pngPath), 'og-share.jpg');
  const input = await fs.readFile(pngPath);
  const buffer = await sharp(input, { failOn: 'none' })
    .rotate()
    .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  await fs.writeFile(jpgPath, buffer);
  return jpgPath;
}

async function main() {
  if (SCAN_DIRS.length === 0) {
    console.error('No image directories found.');
    process.exit(1);
  }

  const files = (await Promise.all(SCAN_DIRS.map(dir => walk(dir)))).flat().sort();
  const report = [];

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const rel = path.relative(ROOT, file);
    const before = (await fs.stat(file)).size;

    if (isException(file)) {
      if (path.basename(file).toLowerCase() === 'og-share.png') {
        const jpg = await ensureOgJpeg(file);
        const jpgSize = (await fs.stat(jpg)).size;
        report.push({
          file: rel,
          action: 'kept-png',
          extra: `${path.relative(ROOT, jpg)} (${(jpgSize / 1024).toFixed(1)} KB jpeg for social)`,
        });
      } else {
        report.push({ file: rel, action: 'kept-exception' });
      }
      continue;
    }

    if (ext === '.webp') {
      if (before <= WEBP_RECOMPRESS_BYTES) {
        report.push({ file: rel, action: 'skip-webp', kb: (before / 1024).toFixed(1) });
        continue;
      }
      const lossless = await usesTransparency(file);
      await writeWebp(file, file, { lossless });
      const after = (await fs.stat(file)).size;
      report.push({
        file: rel,
        action: lossless ? 'recompress-lossless' : 'recompress',
        beforeKb: (before / 1024).toFixed(1),
        afterKb: (after / 1024).toFixed(1),
      });
      continue;
    }

    const output = file.replace(/\.(png|jpe?g)$/i, '.webp');
    const lossless = ext === '.png' && (await usesTransparency(file));
    await writeWebp(file, output, { lossless });
    const after = (await fs.stat(output)).size;
    if (DELETE_ORIGINALS) {
      await fs.rm(file);
    }
    report.push({
      file: rel,
      action: DELETE_ORIGINALS ? (lossless ? 'converted-lossless-deleted' : 'converted-deleted') : lossless ? 'converted-lossless' : 'converted',
      webp: path.relative(ROOT, output),
      beforeKb: (before / 1024).toFixed(1),
      afterKb: (after / 1024).toFixed(1),
    });
  }

  const converted = report.filter(row => row.action.startsWith('converted')).length;
  const recompressed = report.filter(row => row.action.startsWith('recompress')).length;
  console.log(JSON.stringify({ deleteOriginals: DELETE_ORIGINALS, converted, recompressed, report }, null, 2));
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
