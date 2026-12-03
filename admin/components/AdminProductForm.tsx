import type { Product, ProductCategory, ProductOccasion } from "@/data/products";
import { CATALOGUE_PHOTO_MAX, collections, getCollectionId } from "@/data/products";
import { Button } from "@/components/ui/button";
import { ProductImageUpload } from "./ProductImageUpload";
import { ProductPhotoFrameEditor } from "./ProductPhotoFrameEditor";
import { useMemo, useState } from "react";

const fieldClass = "mt-1.5 min-h-11 w-full border border-zinc-700 bg-zinc-900 px-3 text-sm text-zinc-100 outline-none focus:border-gold";

export type AdminProductDraft = {
  name: string;
  code: string;
  price: string;
  color: string;
  category: ProductCategory;
  occasion: ProductOccasion;
  photos: string;
  isNew: boolean;
  description: string;
};

export function productToDraft(product: Product): AdminProductDraft {
  return {
    name: product.name,
    code: product.code,
    price: String(product.price),
    color: product.color,
    category: product.category,
    occasion: product.occasion,
    photos: product.photos.join(", "),
    isNew: Boolean(product.isNew),
    description: product.description,
  };
}

export function draftToProduct(draft: AdminProductDraft, slug: string): Product | null {
  const price = Number(draft.price);
  const photos = draft.photos
    .split(/[,\s]+/)
    .map((value) => Number(value.trim()))
    .filter((value) => Number.isFinite(value) && value >= 1 && value <= CATALOGUE_PHOTO_MAX);
  if (!draft.name.trim() || !Number.isFinite(price) || price <= 0 || photos.length === 0) return null;
  return {
    slug,
    name: draft.name.trim(),
    code: draft.code.trim() || "ARSH-NEW",
    price,
    color: draft.color.trim() || "Multi",
    category: draft.category,
    occasion: draft.occasion,
    photos,
    isNew: draft.isNew,
    description: draft.description.trim() || "New ARSH catalogue entry — confirm details with the owner.",
  };
}

export function AdminProductForm({
  draft,
  onChange,
  onSubmit,
  submitLabel,
}: {
  draft: AdminProductDraft;
  onChange: (patch: Partial<AdminProductDraft>) => void;
  onSubmit: () => void;
  submitLabel: string;
}) {
  const [showImageUpload, setShowImageUpload] = useState(false);
  const photoNumbers = useMemo(
    () =>
      draft.photos
        .split(/[,\s]+/)
        .map((value) => Number(value.trim()))
        .filter((value) => Number.isFinite(value) && value >= 1 && value <= CATALOGUE_PHOTO_MAX),
    [draft.photos],
  );
  const previewFolder = collections.find((c) => c.id === getCollectionId({
    slug: "preview",
    name: draft.name,
    code: draft.code,
    price: Number(draft.price) || 0,
    color: draft.color,
    category: draft.category,
    occasion: draft.occasion,
    photos: [1],
    description: "",
  }))?.name;

  return (
    <form
      className="space-y-5 border border-zinc-800 bg-zinc-900/50 p-5 sm:p-7"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      {previewFolder ? (
        <p className="text-xs text-zinc-400">
          Catalogue folder: <span className="text-gold">{previewFolder}</span> (from category & occasion)
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs sm:col-span-2">
          Product name
          <input value={draft.name} onChange={(e) => onChange({ name: e.target.value })} className={fieldClass} required />
        </label>
        <label className="text-xs">
          Product code
          <input value={draft.code} onChange={(e) => onChange({ code: e.target.value })} className={fieldClass} />
        </label>
        <label className="text-xs">
          Price (INR)
          <input value={draft.price} onChange={(e) => onChange({ price: e.target.value })} inputMode="numeric" className={fieldClass} required />
        </label>
        <label className="text-xs">
          Colour
          <input value={draft.color} onChange={(e) => onChange({ color: e.target.value })} className={fieldClass} />
        </label>
        <label className="text-xs">
          Category
          <select value={draft.category} onChange={(e) => onChange({ category: e.target.value as ProductCategory })} className={fieldClass}>
            <option value="stitched">Stitched</option>
            <option value="unstitched">Unstitched</option>
          </select>
        </label>
        <label className="text-xs">
          Occasion
          <select value={draft.occasion} onChange={(e) => onChange({ occasion: e.target.value as ProductOccasion })} className={fieldClass}>
            <option value="Everyday">Everyday</option>
            <option value="Festive">Festive</option>
          </select>
        </label>
        <div className="sm:col-span-2">
          {showImageUpload ? (
            <ProductImageUpload
              value={draft.photos}
              onChange={(photos) => onChange({ photos })}
              maxPhotos={CATALOGUE_PHOTO_MAX}
            />
          ) : (
            <label className="text-xs">
              Product photos
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="text"
                  value={draft.photos}
                  onChange={(e) => onChange({ photos: e.target.value })}
                  placeholder="e.g. 12, 5, 8"
                  className={fieldClass}
                  required
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                  onClick={() => setShowImageUpload(true)}
                >
                  Upload images
                </Button>
              </div>
              <p className="mt-1 text-[0.6rem] text-zinc-500">
                Enter photo numbers (1–{CATALOGUE_PHOTO_MAX}) or upload images to assign numbers automatically.
              </p>
            </label>
          )}
        </div>
        <label className="flex items-center gap-2 text-xs sm:col-span-2">
          <input type="checkbox" checked={draft.isNew} onChange={(e) => onChange({ isNew: e.target.checked })} />
          Mark as new arrival (shows on home & admin dashboard)
        </label>
        <label className="text-xs sm:col-span-2">
          Description
          <textarea value={draft.description} onChange={(e) => onChange({ description: e.target.value })} rows={4} className={`${fieldClass} py-3`} />
        </label>
      </div>
      <ProductPhotoFrameEditor photoNumbers={photoNumbers} />
      <Button type="submit" className="button-gold min-h-11 w-full sm:w-auto">
        {submitLabel}
      </Button>
    </form>
  );
}