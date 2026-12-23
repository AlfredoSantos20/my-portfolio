#!/usr/bin/env node
/**
 * Creates lightweight WebP card thumbnails for every project screenshot.
 * Full-size originals stay untouched (the Projects modal still opens them).
 *
 *   npm run thumbs
 *
 * Requires ffmpeg on PATH. Output: public/assets/images/thumbs/<name>.webp
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'public/assets/images');
const outDir = path.join(srcDir, 'thumbs');
const WIDTH = 720;

mkdirSync(outDir, { recursive: true });

let before = 0;
let after = 0;

for (const file of readdirSync(srcDir)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const input = path.join(srcDir, file);
  const output = path.join(outDir, `${path.parse(file).name}.webp`);

  const result = spawnSync('ffmpeg', [
    '-v', 'error', '-y', '-i', input,
    '-vf', `scale='min(${WIDTH},iw)':-2:flags=lanczos`,
    '-c:v', 'libwebp', '-quality', '74', '-compression_level', '6',
    output,
  ], { encoding: 'utf8' });

  if (result.error || result.status !== 0) {
    console.error(`Failed: ${file}\n${result.error?.message ?? result.stderr}`);
    process.exitCode = 1;
    continue;
  }

  before += statSync(input).size;
  after += existsSync(output) ? statSync(output).size : 0;
}

console.log(`Thumbnails: ${(before / 1024 / 1024).toFixed(1)} MB -> ${(after / 1024 / 1024).toFixed(1)} MB in ${path.relative(root, outDir)}`);
