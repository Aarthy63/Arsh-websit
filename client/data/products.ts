import { catalogueAssetUrl } from "@/lib/catalogue-assets";

const photoModules = import.meta.glob("../assets/products/*.asset.json", {
  eager: true,
  import: "default",
}) as Record<string, { url: string; original_filename: string }>;

/** WhatsApp catalogue import: product-01 … product-20 in `client/assets/products/`. */
export const CATALOGUE_PHOTO_MAX = 20;

function productPhotoOriginal(number: number) {
  const pad = String(number).padStart(2, "0");
  const asset =
    photoModules[`../assets/products/product-${pad}.jpeg.asset.json`] ??
    photoModules[`../assets/products/product-${pad}.webp.asset.json`];
  if (asset) return catalogueAssetUrl(asset, "products");
  return `/images/products/product-${pad}.jpeg`;
}

/** Prefer dress-only cutout (see `npm run cutout:products`); falls back in `CatalogueProductImage`. */
export function productPhoto(number: number) {
  if (number < 1 || number > CATALOGUE_PHOTO_MAX) {
    throw new Error(`Product photo ${number} is not in the catalogue (use 1–${CATALOGUE_PHOTO_MAX})`);
  }
  const pad = String(number).padStart(2, "0");
  return `/images/products/product-${pad}-cutout.webp`;
}

/** Ordered URLs: cutout first, then catalogue upload / JPEG. */
export function productPhotoSources(number: number) {
  if (number < 1 || number > CATALOGUE_PHOTO_MAX) {
    throw new Error(`Product photo ${number} is not in the catalogue (use 1–${CATALOGUE_PHOTO_MAX})`);
  }
  const cutout = productPhoto(number);
  const original = productPhotoOriginal(number);
  return original === cutout ? [original] : [cutout, original];
}

/** Which product each gallery photo belongs to (stops mixed colours on one page). */
export const PHOTO_PRODUCT_SLUG: Record<number, string> = {
  1: "dhoop-ombre-embroidered-set",
  2: "dhoop-ombre-embroidered-set",
  3: "dhoop-ombre-embroidered-set",
  4: "dhoop-ombre-embroidered-set",
  5: "gulbahar-white-floral-three-piece",
  6: "gulbahar-white-floral-three-piece",
  7: "gulbahar-white-floral-three-piece",
  8: "gulbahar-white-floral-three-piece",
  9: "bahar-printed-lawn-material",
  10: "bahar-printed-lawn-material",
  11: "laal-gul-magenta-embroidered-kurta",
  12: "laal-gul-magenta-embroidered-kurta",
  13: "laal-gul-magenta-embroidered-kurta",
  14: "laal-gul-magenta-embroidered-kurta",
  15: "sage-noor-ombre-embroidered-set",
  16: "sage-noor-ombre-embroidered-set",
  17: "sage-noor-ombre-embroidered-set",
  18: "neel-sky-blue-lace-coord-set",
  19: "neel-sky-blue-lace-coord-set",
  20: "neel-sky-blue-lace-coord-set",
};

export const PHOTO_DISPLAY: Record<number, { color: string; caption: string }> = {
  1: { color: "Grey & Brown", caption: "Ombre set · flat lay" },
  2: { color: "Grey & Brown", caption: "Ombre set · detail" },
  3: { color: "Grey & Brown", caption: "Ombre set · alternate angle" },
  4: { color: "Grey & Brown", caption: "Ombre set · full layout" },
  5: { color: "White Floral", caption: "White floral · catalogue card" },
  6: { color: "White Floral", caption: "White floral · close-up" },
  7: { color: "White Floral", caption: "White floral · styling view" },
  8: { color: "White Floral", caption: "White floral · flat lay" },
  9: { color: "Pastel Floral", caption: "Unstitched lawn · fabric" },
  10: { color: "Pastel Floral", caption: "Unstitched lawn · style card" },
  11: { color: "Magenta", caption: "Magenta kurta · front" },
  12: { color: "Magenta", caption: "Magenta kurta · embroidery" },
  13: { color: "Magenta", caption: "Magenta kurta · dupatta detail" },
  14: { color: "Magenta", caption: "Magenta kurta · flat lay" },
  15: { color: "Sage & Brown", caption: "Sage ombre · ARSH set" },
  16: { color: "Sage & Brown", caption: "Sage ombre · detail" },
  17: { color: "Sage & Brown", caption: "Sage ombre · layout" },
  18: { color: "Sky Blue", caption: "Sky blue · coord set" },
  19: { color: "Sky Blue", caption: "Sky blue · lace detail" },
  20: { color: "Sky Blue", caption: "Sky blue · dupatta view" },
};

export function galleryPhotosForProduct(product: Product): number[] {
  const owned = product.photos.filter((photo) => PHOTO_PRODUCT_SLUG[photo] === product.slug);
  return owned.length ? owned : product.photos;
}

export function displayForPhoto(product: Product, photoNumber: number) {
  const view = PHOTO_DISPLAY[photoNumber];
  if (view) return view;
  return { color: product.color, caption: "Gallery view" };
}

export type ProductCategory = "stitched" | "unstitched";
export type ProductOccasion = "Everyday" | "Festive";

export type Product = {
  slug: string;
  name: string;
  code: string;
  price: number;
  color: string;
  category: ProductCategory;
  occasion: ProductOccasion;
  photos: number[];
  isNew?: boolean;
  description: string;
};

export const products: Product[] = [
  {
    slug: "dhoop-ombre-embroidered-set",
    name: "Dhoop Ombre Embroidered Set",
    code: "ARSH-001",
    price: 3499,
    color: "Grey & Brown",
    category: "stitched",
    occasion: "Festive",
    photos: [1, 2, 3, 4],
    isNew: true,
    description: "Silver-embroidered ombre kurta set from grey-green into copper brown with coordinated trousers and dupatta.",
  },
  {
    slug: "gulbahar-white-floral-three-piece",
    name: "Gulbahar White Floral Three-Piece",
    code: "ARSH-002",
    price: 2899,
    color: "White Floral",
    category: "stitched",
    occasion: "Everyday",
    photos: [5, 6, 7, 8],
    isNew: true,
    description: "White printed three-piece with pearl neckline and lace hem.",
  },
  {
    slug: "bahar-printed-lawn-material",
    name: "Bahar Printed Lawn Material",
    code: "ARSH-003",
    price: 1999,
    color: "Pastel Floral",
    category: "unstitched",
    occasion: "Everyday",
    photos: [9, 10],
    description: "Soft white lawn with scattered pastel florals.",
  },
  {
    slug: "laal-gul-magenta-embroidered-kurta",
    name: "Laal Gul Magenta Embroidered Kurta",
    code: "ARSH-004",
    price: 2799,
    color: "Magenta",
    category: "stitched",
    occasion: "Festive",
    photos: [11, 12, 13, 14],
    isNew: true,
    description: "Bright magenta kurta with metallic floral sleeve embroidery and printed dupatta detail.",
  },
  {
    slug: "sage-noor-ombre-embroidered-set",
    name: "Sage Noor Ombre Embroidered Set",
    code: "ARSH-005",
    price: 3299,
    color: "Sage & Brown",
    category: "stitched",
    occasion: "Festive",
    photos: [15, 16, 17],
    description: "Sage-to-brown ombre set with silver beadwork, salwar and sheer dupatta.",
  },
  {
    slug: "neel-sky-blue-lace-coord-set",
    name: "Neel Sky Blue Lace Coord Set",
    code: "ARSH-006",
    price: 2599,
    color: "Sky Blue",
    category: "stitched",
    occasion: "Everyday",
    photos: [18, 19, 20],
    isNew: true,
    description: "Powder blue kurta with lace hem and cuffs, coordinated trousers and floral striped dupatta.",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export const categoryLabels: Record<ProductCategory | "all", string> = {
  all: "All collections",
  stitched: "Stitched collection",
  unstitched: "Unstitched collection",
};

// Update names and prices here when ARSH confirms catalogue details.
export function formatProductPrice(price: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
}

export const collections = [
  { id: "stitched-lawn", name: "Stitched lawn", subtitle: "Everyday colour & effortless silhouettes", photo: 20 },
  { id: "stitched-formals", name: "Stitched formals", subtitle: "Embroidery & occasion-ready elegance", photo: 15 },
  { id: "unstitched-lawn", name: "Unstitched lawn", subtitle: "Fabric selections for your own silhouette", photo: 9 },
] as const;

export type CollectionId = (typeof collections)[number]["id"];

export type ShopCategorySearch = {
  collection?: CollectionId;
  q?: string;
  priceMax?: number;
};

/**
 * Reference-style "Shop by categories" tiles. Every tile maps to real catalogue
 * filters so the grid, navigation and collection pages never disagree.
 */
export const shopCategories: {
  id: string;
  name: string;
  tagline: string;
  photo: number;
  search: ShopCategorySearch;
}[] = [
  { id: "stitched-lawn", name: "Stitched lawn", tagline: "Elegance redefined", photo: 20, search: { collection: "stitched-lawn" } },
  { id: "stitched-formals", name: "Stitched formals", tagline: "Everyday essentials", photo: 15, search: { collection: "stitched-formals" } },
  { id: "unstitched-lawn", name: "Unstitched lawn", tagline: "Style it your way", photo: 9, search: { collection: "unstitched-lawn" } },
  { id: "festive-edit", name: "Festive edit", tagline: "Celebration ready", photo: 11, search: { q: "festive" } },
  { id: "new-arrivals", name: "New arrivals", tagline: "Just landed", photo: 5, search: { q: "new" } },
  { id: "under-3000", name: "Under ₹3,000", tagline: "Everyday pricing", photo: 18, search: { priceMax: 3000 } },
];

/** Hero tile for the model catalogue — every colour on the model rail. */
export const MODEL_ALL_COLOURS_IMAGE = "/images/models/model-all-colours.png";

export type ModelCategoryTile = {
  id: string;
  name: string;
  tagline: string;
  photo?: number;
  imageSrc?: string;
  to: "/catalogue" | "/lookbook";
  hash?: string;
};

/** Homepage model tiles: all colours first, then each collection’s model looks. */
export const modelCategories: ModelCategoryTile[] = [
  {
    id: "all-colours",
    name: "All colours",
    tagline: "Every shade · stitched & unstitched on model",
    imageSrc: MODEL_ALL_COLOURS_IMAGE,
    to: "/lookbook",
  },
  ...collections.map((collection) => ({
    id: collection.id,
    name: collection.name,
    tagline: collection.subtitle,
    photo: collection.photo,
    to: "/catalogue" as const,
    hash: collection.id,
  })),
];

export function getCollectionId(product: Product): CollectionId {
  if (product.category === "unstitched") return "unstitched-lawn";
  return product.occasion === "Festive" ? "stitched-formals" : "stitched-lawn";
}

export function getProductDetails(product: Product) {
  return [
    { label: "Colour", value: product.color },
    { label: "Collection", value: collections.find((collection) => collection.id === getCollectionId(product))?.name ?? product.category },
    { label: "Occasion", value: product.occasion },
    { label: "Product reference", value: product.code },
    { label: "Presentation", value: product.category === "stitched" ? "Stitched outfit · available sizes to be confirmed" : "Unstitched fabric selection · lengths to be confirmed" },
    { label: "Fabric & included pieces", value: "Confirm composition, lining and the exact included pieces with ARSH before ordering" },
  ];
}
