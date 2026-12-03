type UploadedAsset = {
  url: string;
  original_filename: string;
};

/** Show the full upload without cropping people, rug edges, or alternate hover swaps. */
export const catalogueProductImageClass = "size-full object-contain object-center";

/** Local copies in `public/images/` (see `npm run sync:images`). */
export function catalogueAssetUrl(asset: UploadedAsset, folder?: string): string {
  const prefix = folder ? `/images/${folder}` : "/images";
  return `${prefix}/${asset.original_filename}`;
}
