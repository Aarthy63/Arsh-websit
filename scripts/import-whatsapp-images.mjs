/**
 * Imports JPEGs from a folder into `public/images/products/` + `client/assets/products/*.asset.json`.
 * Usage: node scripts/import-whatsapp-images.mjs "C:\path\to\extracted\folder"
 */
import { copyFile, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = process.argv[2];
if (!srcDir) {
  console.error("Usage: node scripts/import-whatsapp-images.mjs <source-folder>");
  process.exit(1);
}

const { readdir } = await import("node:fs/promises");
const PROJECT_ID = "e593b197-c6eb-4d56-a0f5-33591d16fda0";

function sortWhatsAppName(a, b) {
  const strip = (name) => name.replace(/^WhatsApp Image /, "");
  return strip(a).localeCompare(strip(b), undefined, { numeric: true });
}

const images = (await readdir(srcDir))
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .sort(sortWhatsAppName);

if (!images.length) {
  console.error("No images found in", srcDir);
  process.exit(1);
}

const assetsOut = join(root, "client", "assets", "products");
const publicOut = join(root, "public", "images", "products");
await mkdir(assetsOut, { recursive: true });
await mkdir(publicOut, { recursive: true });

let index = 0;
for (const file of images) {
  index++;
  const num = String(index).padStart(2, "0");
  const ext = file.toLowerCase().endsWith(".png")
    ? "png"
    : file.toLowerCase().endsWith(".webp")
      ? "webp"
      : "jpeg";
  const destName = `product-${num}.${ext}`;
  const srcPath = join(srcDir, file);
  const destPath = join(publicOut, destName);
  await copyFile(srcPath, destPath);
  const size = (await stat(destPath)).size;
  const assetId = randomUUID();
  const meta = {
    version: 1,
    asset_id: assetId,
    project_id: PROJECT_ID,
    url: `/__l5e/assets-v1/${assetId}/${destName}`,
    r2_key: `a/v1/${PROJECT_ID}/${assetId}/${destName}`,
    original_filename: destName,
    size,
    content_type: ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg",
    created_at: new Date().toISOString(),
  };
  await writeFile(join(assetsOut, `${destName}.asset.json`), `${JSON.stringify(meta, null, 2)}\n`, "utf8");
  console.log(`  ${file} → ${destName}`);
}

const manifest = { count: index, importedAt: new Date().toISOString(), source: basename(srcDir) };
await writeFile(join(root, "client", "assets", "products", "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Imported ${index} product images (product-01 … product-${String(index).padStart(2, "0")}).`);