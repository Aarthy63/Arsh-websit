import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";

import { catalogueProductImageClass } from "@/lib/catalogue-assets";
import { formatProductPrice, getProduct, productPhoto } from "@/data/products";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist | ARSH by Bushraa Sharif" },
      { name: "description", content: "Save your favourite ARSH looks and move them to cart when you are ready to enquire." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist, removeFromWishlist, moveWishlistToCart, inCart } = useShoppingStore();
  const items = wishlist.map((slug) => getProduct(slug)).filter(Boolean);
  const missing = wishlist.length - items.length;

  return (
    <div className="page-shell py-12 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow text-muted-foreground">Saved for later</p>
        <h1 className="display-title mt-3 text-4xl sm:text-5xl">Wishlist</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Heart the styles you love while you browse. When you are ready, move them to cart and add order details.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="mx-auto mt-14 flex max-w-md flex-col items-center text-center">
          <Heart className="size-10 text-muted-foreground" strokeWidth={1.25} />
          <h2 className="mt-5 font-serif text-2xl">No saved styles yet</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Tap the heart on any product card to build your wishlist.{missing > 0 ? ` (${missing} saved item unavailable.)` : ""}
          </p>
          <Link to="/shop" className="button-gold mt-6">
            Browse catalogue
          </Link>
        </div>
      ) : (
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <article key={product.slug} className="border border-border bg-card">
              <Link to="/products/$slug" params={{ slug: product.slug }} className="block">
                <img
                  src={productPhoto(product.photos[0] ?? 1)}
                  alt={product.name}
                  className={`aspect-[3/4] w-full bg-muted ${catalogueProductImageClass}`}
                />
              </Link>
              <div className="p-5">
                <p className="text-[0.6rem] uppercase tracking-widest text-muted-foreground">{product.code}</p>
                <Link to="/products/$slug" params={{ slug: product.slug }} className="mt-1 block font-serif text-lg leading-6">
                  {product.name}
                </Link>
                <p className="mt-2 text-sm font-medium">{formatProductPrice(product.price)}</p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-11 w-full rounded-none"
                    disabled={inCart(product.slug)}
                    onClick={() => moveWishlistToCart(product.slug)}
                  >
                    <ShoppingBag className="size-4" /> {inCart(product.slug) ? "Already in cart" : "Move to cart"}
                  </Button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.slug)}
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 text-[0.65rem] uppercase tracking-wider text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" /> Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}