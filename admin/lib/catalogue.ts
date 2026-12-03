import type { Product } from "@/data/products";
import { CATALOGUE_PHOTO_MAX, PHOTO_PRODUCT_SLUG, products as baseProducts } from "@/data/products";

export const ADMIN_CATALOGUE_KEY = "arsh-admin-catalogue-v5";
export const ADMIN_SESSION_KEY = "arsh-admin-session-v1";
export const CATALOGUE_UPDATED_EVENT = "arsh-catalogue-updated";

/** Default PIN for local admin preview — replace with Lovable auth / secrets in production. */
export const ADMIN_PREVIEW_PIN = "arsh4242";

export type AdminCatalogueState = {
  /** Slugs hidden from the customer storefront */
  hiddenSlugs: string[];
  /** Field overrides for catalogue products */
  overrides: Record<string, Partial<Product>>;
  /** Products created in admin (not in static `products.ts`) */
  added: Product[];
  /** Slugs highlighted on the storefront home “featured” strip */
  featuredSlugs: string[];
};

export function defaultAdminCatalogueState(): AdminCatalogueState {
  return { hiddenSlugs: [], overrides: {}, added: [], featuredSlugs: [] };
}

export function loadAdminCatalogueState(): AdminCatalogueState {
  if (typeof window === "undefined") return defaultAdminCatalogueState();
  try {
    const raw = window.localStorage.getItem(ADMIN_CATALOGUE_KEY);
    if (!raw) return defaultAdminCatalogueState();
    return { ...defaultAdminCatalogueState(), ...(JSON.parse(raw) as Partial<AdminCatalogueState>) };
  } catch {
    return defaultAdminCatalogueState();
  }
}

export function saveAdminCatalogueState(state: AdminCatalogueState) {
  window.localStorage.setItem(ADMIN_CATALOGUE_KEY, JSON.stringify(state));
  notifyCatalogueUpdated();
}

export function notifyCatalogueUpdated() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CATALOGUE_UPDATED_EVENT));
}

export function isAdminSessionActive(): boolean {
  if (typeof window === "undefined") return false;
  return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
}

export function setAdminSession(active: boolean) {
  if (active) window.sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
  else window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

function clampPhotos(photos: number[], slug: string): number[] {
  const ok = [
    ...new Set(
      photos.filter((n) => n >= 1 && n <= CATALOGUE_PHOTO_MAX && (!PHOTO_PRODUCT_SLUG[n] || PHOTO_PRODUCT_SLUG[n] === slug)),
    ),
  ];
  return ok.length ? ok : [1];
}

function applyOverride(product: Product, override?: Partial<Product>): Product {
  if (!override) return { ...product, photos: clampPhotos(product.photos, product.slug) };
  const merged = { ...product, ...override, slug: product.slug };
  return { ...merged, photos: clampPhotos(merged.photos, product.slug) };
}

export function mergeAdminCatalogue(base: Product[], state: AdminCatalogueState): Product[] {
  const hidden = new Set(state.hiddenSlugs);
  const mergedBase = base
    .filter((product) => !hidden.has(product.slug))
    .map((product) => applyOverride(product, state.overrides[product.slug]));

  const added = state.added.filter((product) => !hidden.has(product.slug));
  return [...mergedBase, ...added];
}

let clientCache: Product[] | null = null;

export function invalidateCatalogueCache() {
  clientCache = null;
}

export function getStorefrontProducts(): Product[] {
  if (typeof window === "undefined") return baseProducts;
  if (!clientCache) {
    clientCache = mergeAdminCatalogue(baseProducts, loadAdminCatalogueState());
  }
  return clientCache;
}

export function refreshStorefrontProducts(): Product[] {
  invalidateCatalogueCache();
  const list = getStorefrontProducts();
  notifyCatalogueUpdated();
  return list;
}

export function getStoreProduct(slug: string): Product | undefined {
  return getStorefrontProducts().find((product) => product.slug === slug);
}

export function getAdminProductRows(): Product[] {
  const state = loadAdminCatalogueState();
  const addedSlugs = new Set(state.added.map((p) => p.slug));
  const rows = baseProducts.map((product) => applyOverride(product, state.overrides[product.slug]));
  for (const added of state.added) {
    if (!rows.some((row) => row.slug === added.slug)) rows.push(added);
  }
  return rows.filter((row) => addedSlugs.has(row.slug) || baseProducts.some((b) => b.slug === row.slug));
}

export function slugifyName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

export function nextProductCode(rows: Product[]) {
  const numbers = rows
    .map((row) => row.code.match(/ARSH-(\d+)/))
    .filter(Boolean)
    .map((match) => Number(match![1]));
  const next = numbers.length ? Math.max(...numbers) + 1 : 24;
  return `ARSH-${String(next).padStart(3, "0")}`;
}