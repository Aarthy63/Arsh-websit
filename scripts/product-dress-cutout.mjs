/**
 * Removes rug / floor / blue textile backgrounds from flat-lay product photos.
 * Keeps garment fabric, embroidery and lace; trims to the outfit bounding box.
 *
 * Usage:
 *   node scripts/product-dress-cutout.mjs           # all product-NN.jpeg in public/images/products
 *   node scripts/product-dress-cutout.mjs 09        # single number
 *   node scripts/product-dress-cutout.mjs path.jpg  # one file → same folder *-cutout.webp
 */
import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const productsDir = join(root, "public", "images", "products");

function luminance(r, g, b) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function spread(rgb) {
  return Math.max(rgb[0], rgb[1], rgb[2]) - Math.min(rgb[0], rgb[1], rgb[2]);
}

function isChampagneFabric(r, g, b) {
  const lum = luminance(r, g, b);
  const s = spread([r, g, b]);
  return lum > 125 && lum < 248 && r > 140 && g > 125 && b > 88 && s > 5;
}

function isLilacEmbroidery(r, g, b) {
  const s = spread([r, g, b]);
  return s > 9 && r > 80 && b > 75 && g < r + 8 && g < b + 22;
}

/** Strong signal for fabric / embroidery — never treat as background. */
function isGarmentColor(r, g, b) {
  const s = spread([r, g, b]);
  if (s < 8 && luminance(r, g, b) > 210) return false;
  if (isChampagneFabric(r, g, b)) return true;
  if (isLilacEmbroidery(r, g, b)) return true;
  if (g > 70 && g >= r - 25 && g >= b - 20 && s > 12) return true;
  if (r > 120 && r > g + 15 && b > 60 && r > b) return true;
  if (r > 80 && g > 70 && b > 70 && s > 35 && luminance(r, g, b) < 175) return true;
  if (b > 95 && b > r + 12 && s > 20) return true;
  return false;
}

function isBackgroundColor(r, g, b) {
  const lum = luminance(r, g, b);
  const s = spread([r, g, b]);
  if (isGarmentColor(r, g, b)) return false;
  if (lum > 178 && s < 52) return true;
  if (b > 105 && b > r + 16 && b > g + 6) return true;
  if (r > 125 && g > 95 && b < 88 && r > b + 35) return true;
  if (lum > 65 && lum < 178 && s < 24) return true;
  if (r > 150 && g > 108 && b > 82 && r > g + 10 && r > b + 22) return true;
  return false;
}

function idx(x, y, width) {
  return y * width + x;
}

function garmentNearby(data, width, height, x, y, radius = 3) {
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const i = (ny * width + nx) * 4;
      if (isGarmentColor(data[i], data[i + 1], data[i + 2])) return true;
    }
  }
  return false;
}

function floodBackgroundMask(data, width, height) {
  const bg = new Uint8Array(width * height);
  const queue = [];

  function trySeed(x, y) {
    const p = idx(x, y, width);
    if (bg[p]) return;
    const i = p * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (!isBackgroundColor(r, g, b)) return;
    bg[p] = 1;
    queue.push(p);
  }

  for (let x = 0; x < width; x++) {
    trySeed(x, 0);
    trySeed(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    trySeed(0, y);
    trySeed(width - 1, y);
  }

  while (queue.length) {
    const p = queue.pop();
    const x = p % width;
    const y = (p - x) / width;
    for (const [dx, dy] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ]) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const np = idx(nx, ny, width);
      if (bg[np]) continue;
      const i = np * 4;
      if (!isBackgroundColor(data[i], data[i + 1], data[i + 2])) continue;
      bg[np] = 1;
      queue.push(np);
    }
  }

  return bg;
}

async function cutoutFlatLay(inputPath, outputPath) {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const bgMask = floodBackgroundMask(data, width, height);
  const out = Buffer.from(data);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = idx(x, y, width);
      const i = p * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      const keep = isGarmentColor(r, g, b) || garmentNearby(data, width, height, x, y, 6);
      if (bgMask[p] && !keep) {
        out[i + 3] = 0;
        continue;
      }
      if (isBackgroundColor(r, g, b) && !keep) {
        out[i + 3] = 0;
      }
    }
  }

  const trimmed = await sharp(out, { raw: { width, height, channels: 4 } })
    .trim({ threshold: 8 })
    .webp({ lossless: true, alphaQuality: 100 })
    .toBuffer();

  await writeFile(outputPath, trimmed);
  const meta = await sharp(trimmed).metadata();
  console.log(`  ${basename(inputPath)} → ${basename(outputPath)} (${meta.width}×${meta.height})`);
}

async function resolveInputs(argv) {
  if (argv[0] === "--import" && argv[1] && argv[2]) {
    const pad = String(argv[1]).padStart(2, "0");
    await mkdir(productsDir, { recursive: true });
    const dest = join(productsDir, `product-${pad}.jpeg`);
    await copyFile(argv[2], dest);
    console.log(`Copied → ${dest}`);
    return [dest];
  }
  if (argv.length === 0) {
    const files = await readdir(productsDir).catch(() => []);
    return files
      .filter((f) => /^product-\d{2}\.(jpe?g|png|webp)$/i.test(f) && !f.includes("-cutout"))
      .map((f) => join(productsDir, f));
  }
  if (/^\d{1,2}$/.test(argv[0])) {
    const pad = String(argv[0]).padStart(2, "0");
    for (const ext of ["jpeg", "jpg", "png", "webp"]) {
      const path = join(productsDir, `product-${pad}.${ext}`);
      try {
        await sharp(path).metadata();
        return [path];
      } catch {
        /* try next ext */
      }
    }
    throw new Error(`No source image for product ${pad} in ${productsDir}`);
  }
  return [argv[0]];
}

function outputFor(inputPath) {
  const dir = dirname(inputPath);
  const base = basename(inputPath).replace(/\.(jpe?g|png|webp)$/i, "");
  return join(dir, `${base}-cutout.webp`);
}

const inputs = await resolveInputs(process.argv.slice(2));
if (!inputs.length) {
  console.log("No product images found. Run: npm run sync:images");
  process.exit(0);
}

for (const input of inputs) {
  await cutoutFlatLay(input, outputFor(input));
}

console.log(`Done — ${inputs.length} cutout(s). Storefront prefers *-cutout.webp automatically.`);