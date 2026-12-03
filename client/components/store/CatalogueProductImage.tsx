import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";
import { productPhotoSources } from "@/data/products";
import {
  FRAME_UPDATED_EVENT,
  getProductPhotoFrame,
  loadProductPhotoFrameOverrides,
  type ProductPhotoFrame,
  type ProductPhotoFrameOverrides,
} from "@/lib/product-image-frames";

type CatalogueProductImageProps = {
  photo: number;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "eager" | "lazy";
  /** When false, skip dress crop (e.g. lookbook full bleed). */
  framed?: boolean;
  /** Optional static overrides (tests / SSR). */
  frameOverrides?: ProductPhotoFrameOverrides;
};

const cutoutFrame: ProductPhotoFrame = { fit: "contain", objectPosition: "50% 50%", scale: 1 };

export function CatalogueProductImage({
  photo,
  alt,
  className,
  imgClassName,
  loading = "lazy",
  framed = true,
  frameOverrides,
}: CatalogueProductImageProps) {
  const sources = useMemo(() => productPhotoSources(photo), [photo]);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [overrides, setOverrides] = useState<ProductPhotoFrameOverrides>(() => frameOverrides ?? loadProductPhotoFrameOverrides());

  useEffect(() => {
    setSourceIndex(0);
  }, [photo, sources]);

  useEffect(() => {
    if (frameOverrides) return;
    const sync = () => setOverrides(loadProductPhotoFrameOverrides());
    window.addEventListener(FRAME_UPDATED_EVENT, sync);
    return () => window.removeEventListener(FRAME_UPDATED_EVENT, sync);
  }, [frameOverrides]);

  const usingCutout = sourceIndex === 0 && sources[0]?.includes("-cutout");
  const frame = !framed ? null : usingCutout ? cutoutFrame : getProductPhotoFrame(photo, frameOverrides ?? overrides);
  const fitClass = frame?.fit === "contain" ? "object-contain" : "object-cover";

  return (
    <div className={cn("size-full overflow-hidden", usingCutout ? "bg-card" : "bg-muted", className)}>
      <img
        key={sources[sourceIndex]}
        src={sources[sourceIndex]}
        alt={alt}
        loading={loading}
        className={cn("size-full", framed ? fitClass : "object-contain object-center", imgClassName)}
        onError={() => setSourceIndex((index) => (index + 1 < sources.length ? index + 1 : index))}
        style={
          frame
            ? {
                objectPosition: frame.objectPosition,
                transform: frame.scale > 1 ? `scale(${frame.scale})` : undefined,
                transformOrigin: frame.objectPosition,
              }
            : undefined
        }
      />
    </div>
  );
}