type UploadedAsset = {
  url: string;
  original_filename: string;
};

/** Prefer `CatalogueProductImage` for dress-focused crops. Legacy class for bare imgs. */
export const catalogueProductImageClass = "size-full object-cover object-[50%_35%]";

/** Local copies in `public/images/` (see `npm run sync:images`). */
export function catalogueAssetUrl(asset: UploadedAsset, folder?: string): string {
  const prefix = folder ? `/images/${folder}` : "/images";
  return `${prefix}/${asset.original_filename}`;
}
