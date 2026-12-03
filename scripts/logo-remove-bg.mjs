/**
 * Removes logo canvas background; keeps text + dress icon only.
 * Usage: node scripts/logo-remove-bg.mjs [lightSource.png] [darkSource.png]
 */
import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const masterSource = join(root, "public", "images", "arsh-by-bushraa-sharif-logo-dark-source.png");
const lightInput = process.argv[2] ?? masterSource;
const darkInput = process.argv[3] ?? masterSource;
const outLight = join(root, "public", "images", "arsh-by-bushraa-sharif-logo-on-light.png");
const outDark = join(root, "public", "images", "arsh-by-bushraa-sharif-logo.png");

const TEXT_DARK = { r: 0x14, g: 0x21, b: 0x3d };
const BG_TOL = 42;

function isGoldish(r, g, b) {
  return r > 95 && g > 58 && b < 165 && r >= g - 5 && g > b * 0.38;
}

function colorDist(r, g, b, key) {
  return Math.max(Math.abs(r - key.r), Math.abs(g - key.g), Math.abs(b - key.b));
}

function sampleBackgroundKey(data, width, height) {
  const points = [
    [2, 2],
    [width - 3, 2],
    [2, height - 3],
    [width - 3, height - 3],
    [Math.floor(width / 2), 2],
    [Math.floor(width / 2), height - 3],
  ];
  let r = 0;
  let g = 0;
  let b = 0;
  for (const [x, y] of points) {
    const i = (y * width + x) * 4;
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
  }
  return { r: Math.round(r / points.length), g: Math.round(g / points.length), b: Math.round(b / points.length) };
}

function nearWarmPaper(r, g, b) {
  const spread = Math.max(r, g, b) - Math.min(r, g, b);
  return r > 228 && g > 220 && b > 210 && spread < 32;
}

function nearBackground(r, g, b, key) {
  if (colorDist(r, g, b, key) <= BG_TOL) return true;
  return nearWarmPaper(r, g, b);
}

function backgroundAlpha(r, g, b, key) {
  if (nearWarmPaper(r, g, b) && !isGoldish(r, g, b)) {
    const spread = Math.max(r, g, b) - Math.min(r, g, b);
    return spread < 18 ? 0 : Math.round(((spread - 18) / 14) * 255);
  }
  const d = colorDist(r, g, b, key);
  if (d <= BG_TOL) return 0;
  if (isGoldish(r, g, b)) return null;
  if (d < BG_TOL + 32) {
    const fade = (d - BG_TOL) / 32;
    return Math.round(Math.min(255, Math.max(0, fade * 255)));
  }
  return null;
}

function luminance(r, g, b) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function isLightForeground(r, g, b) {
  return luminance(r, g, b) > 175 && !isGoldish(r, g, b);
}

function isDarkForeground(r, g, b) {
  return luminance(r, g, b) < 120 && !isGoldish(r, g, b);
}

function isForegroundPixel(r, g, b) {
  return isLightForeground(r, g, b) || isDarkForeground(r, g, b) || isGoldish(r, g, b);
}

async function processLogo(input, mode) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const bgKey = sampleBackgroundKey(data, info.width, info.height);
  const out = Buffer.from(data);
  const pixelCount = data.length / 4;
  const keepMask = new Uint8Array(pixelCount);

  for (let p = 0; p < pixelCount; p++) {
    const i = p * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (isForegroundPixel(r, g, b)) keepMask[p] = 1;
  }

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const p = i / 4;

    if (nearBackground(r, g, b, bgKey)) {
      out[i + 3] = 0;
      continue;
    }

    const fade = backgroundAlpha(r, g, b, bgKey);
    if (fade !== null) out[i + 3] = fade;

    if (mode === "light" && isLightForeground(r, g, b)) {
      out[i] = TEXT_DARK.r;
      out[i + 1] = TEXT_DARK.g;
      out[i + 2] = TEXT_DARK.b;
      out[i + 3] = 255;
    }
    if (mode === "dark" && (isLightForeground(r, g, b) || isDarkForeground(r, g, b))) {
      out[i] = 255;
      out[i + 1] = 255;
      out[i + 2] = 255;
      out[i + 3] = 255;
    }
    if (isGoldish(r, g, b) && out[i + 3] > 0) {
      out[i + 3] = 255;
    }
  }

  /* Remove halo only outside logo ink — never strip white text */
  for (let p = 0; p < pixelCount; p++) {
    const i = p * 4;
    if (out[i + 3] === 0 || keepMask[p]) continue;
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];
    const spread = Math.max(r, g, b) - Math.min(r, g, b);
    const lum = luminance(r, g, b);
    if (isGoldish(r, g, b)) continue;
    if (mode === "light" && (lum > 235 && spread < 26)) out[i + 3] = 0;
    if (mode === "dark" && nearWarmPaper(r, g, b)) out[i + 3] = 0;
  }

  const png = await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 2 })
    .png({ compressionLevel: 9 })
    .toBuffer();

  console.log(
    `Processed ${input} → ${mode} (bg rgb(${bgKey.r},${bgKey.g},${bgKey.b}), ${png.length} bytes)`,
  );
  return png;
}

const lightPng = await processLogo(lightInput, "light");
await writeFile(outLight, lightPng);
const darkPng = await processLogo(darkInput, "dark");
await writeFile(outDark, darkPng);

const outEmblem = join(root, "public", "images", "arsh-dress-emblem.png");
const darkMeta = await sharp(darkPng).metadata();
const emblemTop = Math.floor((darkMeta.height ?? 0) * 0.72);
await sharp(darkPng)
  .extract({
    left: 0,
    top: emblemTop,
    width: darkMeta.width ?? 1,
    height: Math.max(1, (darkMeta.height ?? 1) - emblemTop),
  })
  .trim({ threshold: 2 })
  .png({ compressionLevel: 9 })
  .toFile(outEmblem);
console.log(`Wrote ${outEmblem}`);