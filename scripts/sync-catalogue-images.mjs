import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = join(root, "client", "assets");
const productsMetaDir = join(assetsDir, "products");
const publicImages = join(root, "public", "images");
const previewHost =
  process.env.LOVABLE_PREVIEW_HOST?.trim() ||
  "id-preview--e593b197-c6eb-4d56-a0f5-33591d16fda0.lovable.app";

async function download(relativeUrl, destPath) {
  const url = `https://${previewHost}${relativeUrl}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${url} → HTTP ${res.status}`);
  }
  await mkdir(dirname(destPath), { recursive: true });
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(destPath, buf);
  return buf.length;
}

async function syncAssetJson(metaPath, destDir) {
  const meta = JSON.parse(await readFile(metaPath, "utf8"));
  const name = meta.original_filename;
  const bytes = await download(meta.url, join(destDir, name));
  return { name, bytes };
}

async function main() {
  const { readdir } = await import("node:fs/promises");
  const productFiles = (await readdir(productsMetaDir))
    .filter((f) => f.endsWith(".asset.json"))
    .sort();

  console.log(`Syncing ${productFiles.length} product images from ${previewHost}…`);
  const productsOut = join(publicImages, "products");
  let total = 0;
  for (const file of productFiles) {
    const { name, bytes } = await syncAssetJson(join(productsMetaDir, file), productsOut);
    total += bytes;
    process.stdout.write(`  ${name} (${bytes} bytes)\n`);
  }

  const logoMeta = join(assetsDir, "arsh-by-bushraa-sharif-logo.png.asset.json");
  const { name: logoName, bytes: logoBytes } = await syncAssetJson(logoMeta, publicImages);
  total += logoBytes;
  console.log(`  ${logoName} (${logoBytes} bytes)`);
  console.log(`Done. ${productFiles.length + 1} files, ${(total / 1024 / 1024).toFixed(2)} MiB → public/images/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});