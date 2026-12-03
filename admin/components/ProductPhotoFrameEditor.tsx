import { useMemo, useState } from "react";

import { CatalogueProductImage } from "@/components/store/CatalogueProductImage";
import {
  frameFromPercentages,
  getProductPhotoFrame,
  loadProductPhotoFrameOverrides,
  parseObjectPosition,
  saveProductPhotoFrameOverrides,
} from "@/lib/product-image-frames";
import { Button } from "@/components/ui/button";

type ProductPhotoFrameEditorProps = {
  photoNumbers: number[];
};

export function ProductPhotoFrameEditor({ photoNumbers }: ProductPhotoFrameEditorProps) {
  const unique = useMemo(() => [...new Set(photoNumbers)].sort((a, b) => a - b), [photoNumbers]);
  const [active, setActive] = useState(unique[0] ?? 1);
  const frame = getProductPhotoFrame(active);
  const { posX, posY } = parseObjectPosition(frame);

  if (unique.length === 0) return null;

  function update(patch: Partial<{ posX: number; posY: number; scale: number }>) {
    const current = getProductPhotoFrame(active);
    const { posX: x, posY: y } = parseObjectPosition(current);
    const next = frameFromPercentages(
      patch.posX ?? x,
      patch.posY ?? y,
      patch.scale ?? current.scale,
      current.fit,
    );
    const store = loadProductPhotoFrameOverrides();
    saveProductPhotoFrameOverrides({ ...store, [active]: next });
  }

  function resetPhoto() {
    const store = loadProductPhotoFrameOverrides();
    const { [active]: _, ...rest } = store;
    saveProductPhotoFrameOverrides(rest);
  }

  return (
    <section className="rounded border border-zinc-800 bg-zinc-950/80 p-4">
      <h3 className="text-sm font-semibold text-gold">Photo crop — dress focus</h3>
      <p className="mt-1 text-xs leading-5 text-zinc-400">
        Adjust how each catalogue photo is cropped on the shop. Changes apply in this browser and sync to the storefront preview.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {unique.map((photo) => (
          <Button
            key={photo}
            type="button"
            variant="ghost"
            onClick={() => setActive(photo)}
            className={`h-8 rounded px-3 text-xs ${active === photo ? "bg-gold text-gold-foreground" : "text-zinc-300"}`}
          >
            Photo {photo}
          </Button>
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="aspect-[3/4] max-w-[14rem] overflow-hidden rounded border border-zinc-700 bg-zinc-900">
          <CatalogueProductImage key={active} photo={active} alt={`Crop preview ${active}`} framed loading="eager" />
        </div>
        <div className="space-y-4 text-xs text-zinc-200">
          <label className="block">
            Horizontal focus ({posX}%)
            <input
              type="range"
              min={0}
              max={100}
              value={posX}
              onChange={(e) => update({ posX: Number(e.target.value) })}
              className="mt-1 w-full"
            />
          </label>
          <label className="block">
            Vertical focus ({posY}% — lower shows more of the outfit)
            <input
              type="range"
              min={0}
              max={100}
              value={posY}
              onChange={(e) => update({ posY: Number(e.target.value) })}
              className="mt-1 w-full"
            />
          </label>
          <label className="block">
            Zoom on dress ({frame.scale.toFixed(2)}×)
            <input
              type="range"
              min={100}
              max={160}
              value={Math.round(frame.scale * 100)}
              onChange={(e) => update({ scale: Number(e.target.value) / 100 })}
              className="mt-1 w-full"
            />
          </label>
          <Button type="button" variant="outline" onClick={resetPhoto} className="h-9 rounded text-xs">
            Reset photo {active} to auto dress crop
          </Button>
        </div>
      </div>
    </section>
  );
}