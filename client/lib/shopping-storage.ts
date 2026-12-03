import type { ProductCategory } from "@/data/products";
import type { OrderEnquiryDetails } from "@/lib/enquiry";

export const SHOPPING_STORAGE_KEY = "arsh-shopping-v1";
export const LEGACY_ENQUIRY_KEY = "arsh-enquiry-list";

export type CartLineDetails = OrderEnquiryDetails;

export type CartRecord = Record<string, CartLineDetails>;

export type ShoppingSnapshot = {
  cart: CartRecord;
  wishlist: string[];
};

export function defaultCartLineDetails(category: ProductCategory): CartLineDetails {
  return {
    quantity: 1,
    size: category === "unstitched" ? "Unstitched fabric" : "Confirm my size",
    postcode: "",
    notes: "",
  };
}

export function emptyShoppingSnapshot(): ShoppingSnapshot {
  return { cart: {}, wishlist: [] };
}

export function parseShoppingSnapshot(raw: string | null): ShoppingSnapshot {
  if (!raw) return emptyShoppingSnapshot();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return emptyShoppingSnapshot();
    const cart = normalizeCart((parsed as ShoppingSnapshot).cart);
    const wishlist = normalizeWishlist((parsed as ShoppingSnapshot).wishlist);
    return { cart, wishlist };
  } catch {
    return emptyShoppingSnapshot();
  }
}

function normalizeWishlist(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item): item is string => typeof item === "string" && item.length > 0))];
}

function normalizeCart(value: unknown): CartRecord {
  if (!value || typeof value !== "object") return {};
  const cart: CartRecord = {};
  for (const [slug, details] of Object.entries(value as Record<string, unknown>)) {
    if (!slug) continue;
    cart[slug] = normalizeCartLine(details);
  }
  return cart;
}

function normalizeCartLine(value: unknown): CartLineDetails {
  const fallback = defaultCartLineDetails("stitched");
  if (!value || typeof value !== "object") return fallback;
  const line = value as Partial<CartLineDetails>;
  return {
    quantity: typeof line.quantity === "number" && line.quantity >= 1 ? Math.trunc(line.quantity) : 1,
    size: typeof line.size === "string" && line.size ? line.size : fallback.size,
    postcode: typeof line.postcode === "string" ? line.postcode : "",
    notes: typeof line.notes === "string" ? line.notes : "",
  };
}

export function migrateLegacyEnquiryList(): ShoppingSnapshot {
  const snapshot = emptyShoppingSnapshot();
  try {
    const raw = window.localStorage.getItem(LEGACY_ENQUIRY_KEY);
    if (!raw) return snapshot;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return snapshot;
    for (const slug of parsed) {
      if (typeof slug === "string" && slug) snapshot.cart[slug] = defaultCartLineDetails("stitched");
    }
    window.localStorage.removeItem(LEGACY_ENQUIRY_KEY);
  } catch {
    window.localStorage.removeItem(LEGACY_ENQUIRY_KEY);
  }
  return snapshot;
}