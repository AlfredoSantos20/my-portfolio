#!/usr/bin/env node
/**
 * Converts the Google Flow camera-move video into scroll-scrubbable WebP image
 * sequences (one set per device tier) plus a manifest the app imports.
 *
 *   npm run frames                      # uses the default video below
 *   npm run frames -- path/to/video.mp4 # or any other source clip
 *
 * Requires ffmpeg + ffprobe on PATH (with libwebp, which standard builds have).
 * Output is committed to the repo, so production builds / Vercel do not need ffmpeg.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const videoDir = path.join(root, 'public/assets/vid');

const findDefaultVideo = () => {
  if (!existsSync(videoDir)) return null;
  const file = readdirSync(videoDir).find((name) => /\.(mp4|mov|webm)$/i.test(name));
  return file ? path.join(videoDir, file) : null;
};

const input = process.argv[2] ? path.resolve(process.argv[2]) : findDefaultVideo();
if (!input || !existsSync(input)) {
  console.error('No source video found. Pass one: npm run frames -- path/to/video.mp4');
  process.exit(1);
}

const outRoot = path.join(root, 'public/assets/sequence');
const manifestPath = path.join(root, 'src/data/sequence.json');

// Preserve every source frame. Only encode the visible center for portrait screens.
// Restore edge contrast before WebP compression. Leave chroma untouched.
const sharpen = 'unsharp=5:5:0.65:3:3:0';
const TIERS = {
  desktop: { quality: 88 },
  mobile: { quality: 85, aspect: 4 / 5 },
};

const run = (cmd, args) => {
  const result = spawnSync(cmd, args, { encoding: 'utf8' });
  if (result.error) {
    console.error(`Could not run ${cmd}: ${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(result.stderr);
    process.exit(result.status ?? 1);
  }
  return result.stdout;
};

const probe = JSON.parse(
  run('ffprobe', [
    '-v', 'error',
    '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height',
    '-of', 'json',
    input,
  ]),
).streams[0];

console.log(`Source: ${path.relative(root, input)} (${probe.width}x${probe.height})`);

const manifest = { source: path.basename(input), aspect: probe.width / probe.height, tiers: {} };

for (const [name, tier] of Object.entries(TIERS)) {
  const height = probe.height;
  const width = tier.aspect ? Math.min(probe.width, Math.ceil(height * tier.aspect / 2) * 2) : probe.width;
  const dir = path.join(outRoot, name);

  mkdirSync(dir, { recursive: true });

  const progress = run('ffmpeg', [
    '-v', 'error', '-progress', 'pipe:1',
    '-y',
    '-i', input,
    '-an',
    '-vf', 'crop=' + width + ':' + height + ',' + sharpen,
    '-c:v', 'libwebp',
    '-quality', String(tier.quality),
    '-compression_level', '6',
    path.join(dir, 'frame_%04d.webp'),
  ]);

  // Count only this export without deleting other files in the asset directory.
  const count = Number([...progress.matchAll(/^frame=(\d+)/gm)].at(-1)?.[1]);
  if (!count) throw new Error('No frames exported for ' + name);
  const files = Array.from({ length: count }, (_, i) => 'frame_' + String(i + 1).padStart(4, '0') + '.webp');
  const bytes = files.reduce((sum, f) => sum + statSync(path.join(dir, f)).size, 0);

  manifest.tiers[name] = {
    path: `/assets/sequence/${name}/frame_`,
    ext: '.webp',
    pad: 4,
    count: files.length,
    width,
    height,
    bytes,
  };

  console.log(`  ${name.padEnd(8)} ${files.length} frames @ ${width}x${height}  ${(bytes / 1024 / 1024).toFixed(2)} MB`);
}

// Static stills for reduced-motion / lightweight mode and as the instant first paint.
const stills = { poster: 'first', finale: 'last' };
for (const [name, which] of Object.entries(stills)) {
  const seek = which === 'first' ? ['-ss', '0'] : ['-sseof', '-0.1'];
  run('ffmpeg', [
    '-v', 'error', '-y', ...seek, '-i', input,
    '-frames:v', '1',
    '-vf', `scale=${Math.min(1280, probe.width)}:-2:flags=lanczos` + ',' + sharpen,
    '-c:v', 'libwebp', '-quality', '88',
    path.join(outRoot, `${name}.webp`),
  ]);
  manifest[name] = `/assets/sequence/${name}.webp`;
}

mkdirSync(path.dirname(manifestPath), { recursive: true });
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Manifest written to ${path.relative(root, manifestPath)}`);
