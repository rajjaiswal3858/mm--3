// Shrinks the site's heavy images WITHOUT changing their pixel dimensions, and records every image's
// size in src/content/imageSizes.json (used to reserve layout space before an image has loaded).
//
//   npm run optimize:images
//
// • Photos stay JPEG (mozjpeg, quality 90+); transparent cut-outs stay WebP (quality 90+, lossless alpha).
//   File names do not change.
// • The untouched original is kept in /image-originals (git-ignored, never served). Files that were already
//   processed are skipped, so running this again never re-compresses an image twice.
// • Large images the site uses also get display copies in /images/_display (640 … 4096 px wide, made from the
//   original). Browsers draw a small card from a small copy instead of decoding a 42-megapixel file, which froze
//   scrolling; src/lib/nearLazy.ts picks a copy with at least as many pixels as the image occupies on screen.
// • A result is only used when it has the same width and height and is at least 10% smaller.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(repo, 'public');
const backup = path.join(repo, 'image-originals');
const logFile = path.join(backup, 'processed.json');
const MIN_BYTES = 100 * 1024;
const MIN_PSNR = 38;
const PARALLEL = 3; // full-size renders are 42 megapixels each: keep memory use modest
sharp.cache(false);
sharp.concurrency(4);

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const rel = (f) => path.relative(pub, f).split(path.sep).join('/');
const mb = (n) => `${(n / 1e6).toFixed(2)} MB`;
const log = fs.existsSync(logFile) ? JSON.parse(fs.readFileSync(logFile, 'utf8')) : {};

// images/offices is only used by the WordPress theme.
const files = walk(path.join(pub, 'images')).filter((f) => /\.(jpe?g|webp)$/i.test(f) && !/^images\/(offices|_display)\//.test(rel(f)));

// Lossy WebP is already compact; only lossless ones (VP8L) or oversized cut-outs are worth redoing.
const isLosslessWebp = (f) => fs.readFileSync(f).subarray(0, 4096).includes('VP8L');
const wanted = (f) => {
  const size = fs.statSync(f).size;
  if (size < MIN_BYTES || log[rel(f)]?.bytes === size) return false;
  return /\.jpe?g$/i.test(f) || size > 700 * 1024 || isLosslessWebp(f);
};

// Mean difference between two images in dB over their visible pixels (38+ is indistinguishable by eye).
async function psnr(a, b) {
  const [x, y] = await Promise.all([a, b].map((i) => sharp(i).ensureAlpha().raw().toBuffer()));
  let sum = 0, n = 0;
  for (let i = 0; i < x.length; i += 4) {
    if (x[i + 3] < 8) continue;
    for (let k = 0; k < 3; k++) sum += (x[i + k] - y[i + k]) ** 2;
    n += 3;
  }
  return sum ? 10 * Math.log10(65025 / (sum / n)) : Infinity;
}

async function optimise(file) {
  const input = fs.readFileSync(file);
  const open = () => sharp(input, { limitInputPixels: false });
  const meta = await open().metadata();
  if ((meta.orientation ?? 1) !== 1) return console.log(`skip  ${rel(file)} (rotated by EXIF)`);
  const pipeline = open().keepIccProfile();
  const small = meta.width * meta.height <= 8e6;
  const encode = (quality) => (meta.format === 'jpeg'
    ? pipeline.clone().jpeg({ quality, mozjpeg: true, progressive: false, chromaSubsampling: small ? '4:4:4' : '4:2:0' })
    : pipeline.clone().webp(quality > 95 ? { nearLossless: true, quality: 60, effort: 6 } : { quality, alphaQuality: 100, smartSubsample: true, effort: 4 })
  ).toBuffer();
  let out = await encode(90);
  // Small, finely detailed images show compression sooner: raise the quality until the result is faithful.
  if (small) for (const q of [94, 96]) if ((await psnr(input, out)) < MIN_PSNR) out = await encode(q);
  const res = await sharp(out, { limitInputPixels: false }).metadata();
  if (res.width !== meta.width || res.height !== meta.height) throw new Error(`${rel(file)}: dimensions changed`);
  if (out.length > input.length * 0.9) return console.log(`keep  ${rel(file)} (already compact)`);
  let keep = path.join(backup, rel(file));
  if (fs.existsSync(keep) && !fs.readFileSync(keep).equals(input)) keep = keep.replace(/(\.\w+)$/, `-${Date.now()}$1`); // a replaced image: keep both originals
  fs.mkdirSync(path.dirname(keep), { recursive: true });
  fs.copyFileSync(file, keep);
  if (fs.statSync(keep).size !== input.length) throw new Error(`${rel(file)}: backup failed`);
  fs.writeFileSync(file, out);
  log[rel(file)] = { bytes: out.length, original: input.length };
  fs.writeFileSync(logFile, JSON.stringify(log, null, 2));
  console.log(`done  ${rel(file)}  ${meta.width}x${meta.height}  ${mb(input.length)} -> ${mb(out.length)}`);
}

const queue = files.filter(wanted).sort((a, b) => fs.statSync(b).size - fs.statSync(a).size);
await Promise.all(Array.from({ length: PARALLEL }, async () => { while (queue.length) await optimise(queue.shift()); }));

// Display copies, named <file>-<width>.<ext>. Rebuilt only when missing or older than the served file.
const WIDTHS = [640, 1280, 2560, 4096];
const source = walk(path.join(repo, 'src')).filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const sizes = {};
const jobs = [];
for (const f of files) {
  const m = await sharp(f, { limitInputPixels: false }).metadata();
  const entry = [m.width, m.height];
  sizes[`/${rel(f)}`] = entry;
  if (m.width <= 2000 || !rel(f).startsWith('images/marquis/') || !source.includes(`/${path.basename(f)}`)) continue;
  const widths = WIDTHS.filter((w) => w < m.width * 0.8);
  entry.push(widths);
  const name = (w) => path.join(pub, 'images/_display', path.relative(path.join(pub, 'images'), f).replace(/(\.\w+)$/, `-${w}$1`));
  const missing = widths.filter((w) => !fs.existsSync(name(w)) || fs.statSync(name(w)).mtimeMs < fs.statSync(f).mtimeMs);
  if (missing.length) jobs.push({ f, missing, name, jpeg: m.format === 'jpeg' });
}
await Promise.all(Array.from({ length: PARALLEL }, async () => {
  while (jobs.length) {
    const { f, missing, name, jpeg } = jobs.shift();
    const original = path.join(backup, rel(f));
    let from = log[rel(f)] && fs.existsSync(original) ? original : f;
    // Largest first; each smaller copy is made from the one before it held in memory, uncompressed.
    for (const w of [...missing].sort((a, b) => b - a)) {
      const px = sharp(from, typeof from === 'string' ? { limitInputPixels: false } : undefined).keepIccProfile().resize({ width: w, kernel: 'lanczos3' });
      fs.mkdirSync(path.dirname(name(w)), { recursive: true });
      const lossless = await px.png({ compressionLevel: 1 }).toBuffer();
      const img = sharp(lossless).keepIccProfile();
      await (jpeg ? img.jpeg({ quality: 90, mozjpeg: true, progressive: false, chromaSubsampling: '4:4:4' }) : img.webp({ quality: 90, alphaQuality: 100, smartSubsample: true })).toFile(name(w));
      from = lossless;
    }
  }
}));
fs.writeFileSync(path.join(repo, 'src/content/imageSizes.json'), `${JSON.stringify(sizes).replace(/\],/g, '],\n')}\n`);
console.log(`${Object.keys(sizes).length} image sizes -> src/content/imageSizes.json`);
