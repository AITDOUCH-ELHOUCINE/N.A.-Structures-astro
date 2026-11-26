/**
 * Non-destructive media pipeline. Originals are never modified or deleted.
 *   npm run media            WebP variants (max 1920px wide) of every raster image + manifest
 *   npm run media -- --video web-sized MP4 of the hero video (needs ffmpeg on PATH; slow)
 *
 * Writes src/lib/media-manifest.json, which src/lib/media.ts uses to serve the smaller
 * file with real width/height (no layout shift). Re-run after adding images.
 */
import { readdirSync, statSync, existsSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const manifestPath = join(root, 'src/lib/media-manifest.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : { images: {}, videos: {} };
manifest.images = {};

const kb = (n) => `${Math.round(n / 1024)} KB`;
let before = 0, after = 0;

for (const dirName of ['images', 'partners']) {
const imgDir = join(pub, 'media', dirName);
for (const file of readdirSync(imgDir).sort()) {
  const ext = extname(file).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;
  const src = join(imgDir, file);
  const original = statSync(src).size;
  const out = join(imgDir, `${basename(file, extname(file))}.webp`);
  const meta = await sharp(src).metadata();
  const info = await sharp(src).rotate().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(out);
  before += original;
  const key = `/media/${dirName}/${file}`;
  if (info.size < original) {
    after += info.size;
    manifest.images[key] = { src: `/media/${dirName}/${basename(out)}`, width: info.width, height: info.height };
    console.log(`${file}: ${kb(original)} -> ${kb(info.size)} (${info.width}x${info.height})`);
  } else {
    after += original;
    manifest.images[key] = { src: key, width: meta.width, height: meta.height };
    console.log(`${file}: kept original (${kb(original)})`);
  }
}
}
console.log(`Images: ${kb(before)} -> ${kb(after)}`);

if (process.argv.includes('--video')) {
  const vdir = join(pub, 'media/videos');
  const input = join(vdir, 'hero-alt.mp4');
  const output = join(vdir, 'hero-alt.web.mp4');
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', input, '-vf', "scale='min(1280,iw)':-2", '-c:v', 'libx264', '-crf', '32', '-maxrate', '1500k', '-bufsize', '3000k', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', output], { stdio: 'inherit' });
  if (r.status === 0) {
    manifest.videos['/media/videos/hero-alt.mp4'] = '/media/videos/hero-alt.web.mp4';
    console.log(`hero-alt.mp4: ${kb(statSync(input).size)} -> ${kb(statSync(output).size)}`);
  } else console.warn('ffmpeg failed or not found: video manifest unchanged');
}

writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log('Wrote src/lib/media-manifest.json');
