import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WARN_ONLY = process.argv.includes('--warn');
const IMAGE_EXTENSIONS = /\.(?:png|jpe?g|webp|avif|gif|svg|ico)$/i;
const TEXT_EXTENSIONS = new Set([
  '.cjs',
  '.css',
  '.html',
  '.js',
  '.jsx',
  '.json',
  '.md',
  '.mjs',
  '.scss',
  '.ts',
  '.tsx',
  '.xml',
  '.webmanifest',
]);
const SKIP_DIRS = new Set(['.git', 'backup-images', 'dist', 'node_modules']);

async function walk(dir, predicate) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const found = [];

  for (const entry of entries) {
    if (entry.isDirectory() && SKIP_DIRS.has(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...(await walk(fullPath, predicate)));
    } else if (predicate(fullPath)) {
      found.push(fullPath);
    }
  }

  return found;
}

function toPosix(filePath) {
  return filePath.split(path.sep).join('/');
}

function lineAt(text, index) {
  return text.slice(0, index).split('\n').length;
}

function imageTarget(reference, sourceFile, fromWebpImage = false) {
  let value = reference.split(/[?#]/, 1)[0];
  if (/^https?:\/\//i.test(value)) return null;

  if (fromWebpImage && !IMAGE_EXTENSIONS.test(value)) {
    value += '.webp';
  }

  if (value.startsWith('/')) {
    return path.resolve(ROOT, 'public', value.slice(1));
  }
  if (value.startsWith('public/')) {
    return path.resolve(ROOT, value);
  }
  if (value.startsWith('images/')) {
    return path.resolve(ROOT, 'public', value);
  }
  if (value.startsWith('src/')) {
    return path.resolve(ROOT, value);
  }
  if (value.startsWith('./') || value.startsWith('../')) {
    return path.resolve(path.dirname(sourceFile), value);
  }
  return fromWebpImage ? path.resolve(ROOT, 'public', 'images', value) : null;
}

async function main() {
  const imageFiles = await walk(ROOT, filePath => IMAGE_EXTENSIONS.test(filePath));
  const imageIndex = new Set(imageFiles.map(filePath => toPosix(path.relative(ROOT, filePath))));
  const textFiles = await walk(ROOT, filePath =>
    TEXT_EXTENSIONS.has(path.extname(filePath).toLowerCase()),
  );
  const missing = new Map();
  const referencePattern =
    /(?:^|[\s"'`(=])((?:https?:\/\/|\/|\.{1,2}\/|public\/|src\/|images\/)?[A-Za-z0-9_@./-]+\.(?:png|jpe?g|webp|avif|gif|svg|ico))(?:[?#][^"'`\s)]*)?(?=$|[\s"'`),])/gim;
  const helperPattern = /\bwebpImage\s*\(\s*(['"`])([^'"`]+)\1\s*\)/g;

  for (const filePath of textFiles) {
    const text = await fs.readFile(filePath, 'utf8');
    const sourceFile = filePath;
    const relativeFile = toPosix(path.relative(ROOT, filePath));
    const references = [];

    for (const match of text.matchAll(referencePattern)) {
      references.push({
        fromWebpImage: false,
        value: match[1],
        index: match.index + match[0].indexOf(match[1]),
      });
    }
    for (const match of text.matchAll(helperPattern)) {
      references.push({ fromWebpImage: true, value: match[2], index: match.index });
    }

    for (const reference of references) {
      const target = imageTarget(reference.value, sourceFile, reference.fromWebpImage);
      if (!target) continue;

      const relativeTarget = toPosix(path.relative(ROOT, target));
      if (imageIndex.has(relativeTarget)) continue;

      const line = lineAt(text, reference.index);
      const key = `${relativeFile}:${line}:${reference.value}`;
      missing.set(key, `${relativeFile}:${line} references missing image ${reference.value}`);
    }
  }

  if (missing.size === 0) {
    console.log('Image references OK.');
    return;
  }

  const heading = `Image reference check found ${missing.size} missing reference(s):`;
  if (WARN_ONLY) {
    console.warn(`Warning: ${heading}`);
  } else {
    console.error(heading);
  }
  for (const message of missing.values()) {
    (WARN_ONLY ? console.warn : console.error)(` - ${message}`);
  }

  if (!WARN_ONLY) process.exitCode = 1;
}

main().catch(error => {
  console.error('Image reference check failed:', error);
  process.exitCode = 1;
});
