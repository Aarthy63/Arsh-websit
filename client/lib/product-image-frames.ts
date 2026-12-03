import { PHOTO_DISPLAY } from "@/data/products";

export const PRODUCT_IMAGE_FRAMES_KEY = "arsh-product-image-frames-v1";
export const FRAME_UPDATED_EVENT = "arsh-image-frames-updated";

export type ProductPhotoFrame = {
  /** CSS object-position, e.g. `50% 35%` — focus on the outfit area */
  objectPosition: string;
  /** Zoom inside the crop frame (dress detail); clipped by parent overflow */
  scale: number;
  fit: "cover" | "contain";
};

export type ProductPhotoFrameOverrides = Record<number, ProductPhotoFrame>;

function defaultFrameForPhoto(photo: number): ProductPhotoFrame {
  const caption = (PHOTO_DISPLAY[photo]?.caption ?? "").toLowerCase();

  if (caption.includes("flat lay") || caption.includes("fabric") || caption.includes("layout")) {
    return { fit: "cover", objectPosition: "50% 48%", scale: 1.1 };
  }
  if (
    caption.includes("detail") ||
    caption.includes("embroidery") ||
    caption.includes("lace") ||
    caption.includes("dupatta") ||
    caption.includes("close")
  ) {
    return { fit: "cover", objectPosition: "50% 50%", scale: 1.28 };
  }
  if (caption.includes("front") || caption.includes("styling") || caption.includes("catalogue card")) {
    return { fit: "cover", objectPosition: "50% 30%", scale: 1.14 };
  }

  return { fit: "cover", objectPosition: "50% 35%", scale: 1.12 };
}

export function loadProductPhotoFrameOverrides(): ProductPhotoFrameOverrides {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PRODUCT_IMAGE_FRAMES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProductPhotoFrameOverrides;
    return typeof parsed === "object" && parsed ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProductPhotoFrameOverrides(overrides: ProductPhotoFrameOverrides) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PRODUCT_IMAGE_FRAMES_KEY, JSON.stringify(overrides));
  window.dispatchEvent(new CustomEvent(FRAME_UPDATED_EVENT));
}

export function getProductPhotoFrame(photo: number, overrides?: ProductPhotoFrameOverrides): ProductPhotoFrame {
  const store = overrides ?? loadProductPhotoFrameOverrides();
  return store[photo] ?? defaultFrameForPhoto(photo);
}

export function frameFromPercentages(posX: number, posY: number, scale: number, fit: "cover" | "contain" = "cover"): ProductPhotoFrame {
  const x = Math.min(100, Math.max(0, posX));
  const y = Math.min(100, Math.max(0, posY));
  const zoom = Math.min(1.6, Math.max(1, scale));
  return { fit, objectPosition: `${x}% ${y}%`, scale: zoom };
}

export function parseObjectPosition(frame: ProductPhotoFrame): { posX: number; posY: number } {
  const parts = frame.objectPosition.trim().split(/\s+/);
  const x = Number.parseFloat(parts[0] ?? "50");
  const y = Number.parseFloat(parts[1] ?? parts[0] ?? "50");
  return {
    posX: Number.isFinite(x) ? x : 50,
    posY: Number.isFinite(y) ? y : 50,
  };
}