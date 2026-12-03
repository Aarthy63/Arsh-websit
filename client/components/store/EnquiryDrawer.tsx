import { useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ShoppingBag, Trash2, X } from "lucide-react";

import { CartLineEditor } from "@/components/store/CartLineEditor";
import { CatalogueProductImage } from "@/components/store/CatalogueProductImage";
import { formatProductPrice, getProduct } from "@/data/products";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { defaultCartLineDetails } from "@/lib/shopping-storage";
import { Button } from "@/components/ui/button";

export function EnquiryDrawer() {
  const navigate = useNavigate();
  const { cartSlugs, cart, cartOpen, setCartOpen, removeFromCart, clearCart, updateCartLine } = useShoppingStore();

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setCartOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [setCartOpen]);

  if (!cartOpen) return null;

  const lines = cartSlugs
    .map((slug) => {
      const product = getProduct(slug);
      if (!product) return null;
      return {
        product,
        details: cart[slug] ?? defaultCartLineDetails(product.category),
      };
    })
    .filter(Boolean) as {
    product: NonNullable<ReturnType<typeof getProduct>>;
    details: ReturnType<typeof defaultCartLineDetails>;
  }[];

  function placeOrder() {
    setCartOpen(false);
    void navigate({ to: "/cart", search: { placed: "1" } });
  }

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="Close cart" onClick={() => setCartOpen(false)} className="absolute inset-0 bg-primary/60 backdrop-blur-sm" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-card text-card-foreground shadow-lift animate-fade-in"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <p className="eyebrow text-muted-foreground">Cart</p>
            <h2 id="cart-title" className="mt-1 font-serif text-2xl">Order details</h2>
          </div>
          <button type="button" autoFocus aria-label="Close cart" onClick={() => setCartOpen(false)} className="grid size-11 place-items-center border border-border hover:bg-muted">
            <X className="size-5" />
          </button>
        </div>

        <div className="fine-scrollbar flex-1 overflow-y-auto px-6 py-5">
          {lines.length ? (
            <div className="space-y-8">
              {lines.map(({ product, details }) => (
                <div key={product.slug} className="border-b border-border pb-6">
                  <div className="flex gap-4">
                    <Link to="/products/$slug" params={{ slug: product.slug }} onClick={() => setCartOpen(false)} className="w-20 shrink-0">
                      <div className="aspect-[3/4] w-full bg-muted">
                        <CatalogueProductImage photo={product.photos[0] ?? 1} alt={product.name} loading="lazy" />
                      </div>
                    </Link>
                    <div className="min-w-0 flex-1 py-1">
                      <p className="text-[0.6rem] uppercase tracking-widest text-muted-foreground">{product.code}</p>
                      <Link to="/products/$slug" params={{ slug: product.slug }} onClick={() => setCartOpen(false)} className="mt-1 block font-serif text-lg leading-6">
                        {product.name}
                      </Link>
                      <p className="mt-2 text-xs">
                        {formatProductPrice(product.price)}
                      </p>
                      <button type="button" onClick={() => removeFromCart(product.slug)} className="mt-2 inline-flex items-center gap-1.5 text-[0.65rem] uppercase tracking-wider text-muted-foreground hover:text-destructive">
                        <Trash2 className="size-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                  <CartLineEditor product={product} details={details} onChange={(patch) => updateCartLine(product.slug, patch)} compact />
                </div>
              ))}
              <Link to="/cart" onClick={() => setCartOpen(false)} className="block text-center text-[0.65rem] uppercase tracking-widest text-accent underline-offset-4 hover:underline">
                Edit on full cart page
              </Link>
            </div>
          ) : (
            <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
              <ShoppingBag className="size-9 text-muted-foreground" strokeWidth={1.25} />
              <h3 className="mt-5 font-serif text-2xl">Your cart is empty</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">Add outfits from the catalogue, then set size and delivery preferences before placing your order.</p>
              <Link to="/shop" onClick={() => setCartOpen(false)} className="button-outline mt-6">
                Explore collection
              </Link>
            </div>
          )}
        </div>

        {lines.length ? (
          <div className="border-t border-border bg-background p-6">
            <p className="text-xs leading-5 text-muted-foreground">
              No payment here. Finish on the order placed screen, then send your details to ARSH on WhatsApp.
            </p>
            <Button type="button" asChild className="button-gold mt-4 min-h-13 w-full">
              <Link to="/checkout" onClick={() => setCartOpen(false)}>
                Proceed to checkout
              </Link>
            </Button>
            <Button type="button" variant="outline" className="mt-3 min-h-11 w-full rounded-none" onClick={placeOrder}>
              Place order (WhatsApp)
            </Button>
            <button type="button" onClick={clearCart} className="mt-4 w-full text-center text-[0.65rem] uppercase tracking-wider text-muted-foreground hover:text-destructive">
              Clear cart
            </button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}