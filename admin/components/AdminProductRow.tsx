import { Link } from "@tanstack/react-router";
import { Eye, EyeOff, Star } from "lucide-react";

import { formatProductPrice, productPhoto, products as baseProducts, type Product } from "@/data/products";
import { catalogueProductImageClass } from "@/lib/catalogue-assets";
import { Button } from "@/components/ui/button";

type AdminProductRowProps = {
  product: Product;
  hidden: boolean;
  featured: boolean;
  isAdminOnly: boolean;
  selected: boolean;
  onToggleSelect: () => void;
  onToggleHidden: () => void;
  onToggleFeatured: () => void;
};

export function AdminProductRow({
  product,
  hidden,
  featured,
  isAdminOnly,
  selected,
  onToggleSelect,
  onToggleHidden,
  onToggleFeatured,
}: AdminProductRowProps) {
  const isBase = baseProducts.some((row) => row.slug === product.slug);

  return (
    <tr className={hidden ? "opacity-50" : undefined}>
      <td className="px-3 py-3">
        <input type="checkbox" checked={selected} onChange={onToggleSelect} aria-label={`Select ${product.name}`} />
      </td>
      <td className="px-3 py-3">
        <div className="flex items-center gap-3">
          <div className="size-12 shrink-0 overflow-hidden bg-zinc-800">
            <img src={productPhoto(product.photos[0] ?? 1)} alt="" className={catalogueProductImageClass} />
          </div>
          <div>
            <p className="font-medium">{product.name}</p>
            <p className="text-xs text-zinc-500">
              {product.code} · {product.color}
            </p>
          </div>
        </div>
      </td>
      <td className="px-3 py-3">{formatProductPrice(product.price)}</td>
      <td className="px-3 py-3 text-xs text-zinc-400">
        {product.isNew ? <span className="text-gold">New</span> : null}
        {isAdminOnly ? <span className="ml-2">Admin upload</span> : null}
        {isBase ? null : isAdminOnly ? null : <span className="ml-2">Custom</span>}
      </td>
      <td className="px-3 py-3">
        <div className="flex gap-1">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="size-9 rounded-none p-0"
            title={hidden ? "Show on store" : "Hide from store"}
            onClick={onToggleHidden}
          >
            {hidden ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className={`size-9 rounded-none p-0 ${featured ? "text-gold" : ""}`}
            title="Feature on home"
            onClick={onToggleFeatured}
          >
            <Star className={`size-4 ${featured ? "fill-gold" : ""}`} />
          </Button>
        </div>
      </td>
      <td className="px-3 py-3">
        <Link to="/admin/products/$slug/edit" params={{ slug: product.slug }} className="text-xs text-gold hover:underline">
          Edit
        </Link>
      </td>
    </tr>
  );
}