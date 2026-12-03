import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Check, Heart, Plus, Trash2 } from "lucide-react";

import { OrderDetailsSummary } from "@/components/store/OrderDetailsSummary";
import { CatalogueProductImage } from "@/components/store/CatalogueProductImage";
import { formatProductPrice, type Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { defaultCartLineDetails } from "@/lib/shopping-storage";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
  /** When set, `?cart=added` is appended after add (catalogue pages). */
  cartSearchFrom?: "/shop";
  /** Hide colour line under the image (e.g. on product detail “related” row). */
  hideColor?: boolean;
  /** Bordered card with “View details” — homepage / showcase grids. */
  showcase?: boolean;
};

export function ProductCard({ product, priority = false, cartSearchFrom, hideColor = false, showcase = false }: ProductCardProps) {
  const navigate = useNavigate();
  const { inCart, inWishlist, addToCart, removeFromCart, setCartOpen, toggleWishlist, getCartLine } = useShoppingStore();
  const selected = inCart(product.slug);
  const saved = inWishlist(product.slug);
  const savedDetails = selected ? getCartLine(product.slug) ?? defaultCartLineDetails(product.category) : null;

  function handleAddToCart() {
    addToCart(product.slug, defaultCartLineDetails(product.category));
    if (cartSearchFrom) {
      void navigate({
        to: cartSearchFrom,
        search: (previous) => ({ ...previous, cart: "added" }),
        replace: true,
      });
    }
    setCartOpen(true);
  }

  if (showcase) {
    return (
      <article className="group min-w-0 overflow-hidden rounded-lg border border-border bg-card shadow-soft transition hover:shadow-lift">
        <Link to="/products/$slug" params={{ slug: product.slug }} className="block">
          <div className="aspect-[3/4] overflow-hidden bg-muted transition duration-500 group-hover:scale-[1.02]">
            <CatalogueProductImage
              photo={product.photos[0] ?? 1}
              alt={product.name}
              loading={priority ? "eager" : "lazy"}
            />
          </div>
        </Link>
        <div className="border-t border-border px-3 py-3 text-center">
          <p className="line-clamp-2 font-medium text-sm leading-snug">{product.name}</p>
          <p className="mt-1 text-xs text-muted-foreground">{formatProductPrice(product.price)}</p>
          <Button asChild className="button-plum mt-3 h-9 w-full text-xs">
            <Link to="/products/$slug" params={{ slug: product.slug }}>
              View details
            </Link>
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article className="group min-w-0">
      <div className="relative overflow-hidden bg-muted">
        <Link to="/products/$slug" params={{ slug: product.slug }} aria-label={`View ${product.name}`}>
          <div className="aspect-[3/4] overflow-hidden transition duration-700 ease-out group-hover:scale-[1.02]">
            <CatalogueProductImage
              photo={product.photos[0] ?? 1}
              alt={product.name}
              loading={priority ? "eager" : "lazy"}
            />
          </div>
        </Link>
        {product.isNew ? (
          <span className="absolute left-3 top-3 bg-gold px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-gold-foreground">New</span>
        ) : null}
        <Button
          type="button"
          variant="ghost"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.slug)}
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-card/90 text-foreground shadow-sm backdrop-blur-sm transition hover:text-accent"
        >
          <Heart className={`size-4 ${saved ? "fill-current text-accent" : ""}`} />
        </Button>
      </div>

      <div className="border-x border-b border-border bg-card px-2 py-2" aria-label="Cart actions">
        {selected && savedDetails ? (
          <div className="mb-2 px-1">
            <OrderDetailsSummary details={savedDetails} compact />
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              hash="order-details"
              className="mt-1 block text-[0.6rem] uppercase tracking-widest text-accent underline-offset-2 hover:underline"
            >
              Edit order details
            </Link>
          </div>
        ) : null}
        {selected ? (
          <div className="flex gap-2">
            <Button type="button" variant="default" className="min-h-10 flex-1 rounded-none text-[0.65rem] uppercase tracking-wider" onClick={() => setCartOpen(true)}>
              <Check className="size-4" /> In cart · Open
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-10 shrink-0 rounded-none px-3"
              aria-label={`Remove ${product.name} from cart`}
              onClick={() => removeFromCart(product.slug)}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ) : (
          <Button type="button" variant="default" className="min-h-10 w-full rounded-none text-[0.65rem] uppercase tracking-wider" onClick={handleAddToCart}>
            <Plus className="size-4" /> Add to cart
          </Button>
        )}
      </div>

      <div className="pt-4 text-center">
        <p className="text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
          {hideColor ? product.code : `${product.code} · ${product.color}`}
        </p>
        <Link
          to="/products/$slug"
          params={{ slug: product.slug }}
          className="mt-2 inline-flex items-start justify-center gap-1.5 font-serif text-lg leading-6 transition-colors hover:text-muted-foreground"
        >
          {product.name}
          <ArrowUpRight className="mt-1 size-3.5 shrink-0" aria-hidden="true" />
        </Link>
        <p className="mt-2 text-sm font-medium">{formatProductPrice(product.price)}</p>
      </div>
    </article>
  );
}