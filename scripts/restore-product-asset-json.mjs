/**
 * Rebuilds `client/assets/products/*.asset.json` from the last Vite/Nitro bundle
 * when metadata files were accidentally removed. Only keeps product-01 … product-10.
 */
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const bundlePath = join(
  root,
  "node_modules",
  ".nitro",
  "vite",
  "services",
  "ssr",
  "assets",
  "products-D8nzDzWQ.js",
);
const outDir = join(root, "client", "assets", "products");

const bundle = await readFile(bundlePath, "utf8");
const start = bundle.indexOf('var photoModules = /* #__PURE__ */ Object.assign({');
if (start < 0) throw new Error("Could not find photoModules in bundle");
const objectStart = bundle.indexOf("{", start);
let depth = 0;
let objectEnd = -1;
for (let i = objectStart; i < bundle.length; i++) {
  const ch = bundle[i];
  if (ch === "{") depth++;
  else if (ch === "}") {
    depth--;
    if (depth === 0) {
      objectEnd = i;
      break;
    }
  }
}
if (objectEnd < 0) throw new Error("Could not parse photoModules object");
const objectLiteral = bundle.slice(objectStart, objectEnd + 1);
const photoModules = Function(`"use strict"; return (${objectLiteral});`)();

const CATALOGUE_PHOTO_MAX = 10;
let written = 0;
for (const [key, meta] of Object.entries(photoModules)) {
  const name = key.replace("../assets/products/", "");
  const match = name.match(/^product-(\d{2})\.webp\.asset\.json$/);
  if (!match) continue;
  const num = Number(match[1]);
  if (num < 1 || num > CATALOGUE_PHOTO_MAX) continue;
  await writeFile(join(outDir, name), `${JSON.stringify(meta, null, 2)}\n`, "utf8");
  written++;
}
console.log(`Restored ${written} product asset metadata files (1–${CATALOGUE_PHOTO_MAX}) → client/assets/products/`);