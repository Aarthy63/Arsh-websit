import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Check, Heart, MessageCircle, Plus, Trash2 } from "lucide-react";

import { CartLineEditor } from "@/components/store/CartLineEditor";
import { OrderDetailsSummary } from "@/components/store/OrderDetailsSummary";
import type { Product } from "@/data/products";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { buildProductEnquiry, buildWhatsAppUrl } from "@/lib/enquiry";
import { defaultCartLineDetails, type CartLineDetails } from "@/lib/shopping-storage";
import { Button } from "@/components/ui/button";

export function ProductOrderOptions({ product }: { product: Product }) {
  const navigate = useNavigate({ from: "/products/$slug" });
  const { inCart, inWishlist, addToCart, removeFromCart, updateCartLine, getCartLine, setCartOpen, toggleWishlist } = useShoppingStore();
  const selected = inCart(product.slug);
  const saved = inWishlist(product.slug);

  const [details, setDetails] = useState<CartLineDetails>(() =>
    getCartLine(product.slug) ?? defaultCartLineDetails(product.category),
  );

  useEffect(() => {
    const line = getCartLine(product.slug);
    if (line) setDetails(line);
  }, [getCartLine, product.slug]);

  function patchDetails(patch: Partial<CartLineDetails>) {
    setDetails((current) => {
      const next = { ...current, ...patch };
      if (selected) updateCartLine(product.slug, patch);
      return next;
    });
  }

  function addWithDetails() {
    addToCart(product.slug, details);
    void navigate({ search: { cart: "added" }, replace: true });
    setCartOpen(true);
  }

  function removeFromCartWithQuery() {
    removeFromCart(product.slug);
    void navigate({ search: {}, replace: true });
  }

  return (
    <form
      id="order-details"
      className="mt-6 scroll-mt-28 border-2 border-accent/25 bg-secondary/20 p-5 sm:p-6"
      onSubmit={(event) => event.preventDefault()}
    >
      <p className="eyebrow text-accent">Order enquiry</p>
      <h2 className="font-serif text-2xl">Order details</h2>
      <p className="mt-2 text-xs leading-6 text-muted-foreground">
        Set size, quantity and delivery notes here. They are saved in your cart and sent on WhatsApp.
      </p>

      {selected ? (
        <div className="mt-4">
          <p className="mb-2 text-[0.65rem] uppercase tracking-widest text-muted-foreground">Currently saved</p>
          <OrderDetailsSummary details={details} />
        </div>
      ) : null}

      <div className="mt-4">
        <CartLineEditor product={product} details={details} onChange={patchDetails} />
      </div>

      <Button variant="outline" className="mt-5 min-h-12 w-full rounded-none" onClick={() => (selected ? setCartOpen(true) : addWithDetails())}>
        {selected ? <Check /> : <Plus />}
        {selected ? "View cart" : "Add to cart"}
      </Button>
      <Button
        type="button"
        className="button-gold mt-3 min-h-12 w-full"
        onClick={() => {
          addToCart(product.slug, details);
          void navigate({ to: "/checkout" });
        }}
      >
        Buy now
      </Button>
      <Button type="button" variant="outline" className="mt-3 min-h-12 w-full rounded-none" onClick={() => {
        if (!selected) addToCart(product.slug, details);
        void navigate({ to: "/cart", search: { placed: "1" } });
      }}>
        Place order (WhatsApp)
      </Button>
      <Button asChild variant="ghost" className="mt-2 min-h-11 w-full whitespace-normal rounded-none text-xs uppercase tracking-wider">
        <a href={buildWhatsAppUrl(buildProductEnquiry(product, details))} target="_blank" rel="noreferrer">
          <MessageCircle className="size-4" /> Or message this item on WhatsApp
        </a>
      </Button>
      {selected ? (
        <Button type="button" variant="ghost" className="mt-2 min-h-11 w-full rounded-none text-xs uppercase tracking-wider text-muted-foreground hover:text-destructive" onClick={removeFromCartWithQuery}>
          <Trash2 className="size-4" /> Remove from cart
        </Button>
      ) : null}
      <Button type="button" variant="ghost" className="mt-2 min-h-11 w-full rounded-none text-xs uppercase tracking-wider" onClick={() => toggleWishlist(product.slug)}>
        <Heart className={`size-4 ${saved ? "fill-current text-accent" : ""}`} />
        {saved ? "Saved to wishlist" : "Save to wishlist"}
      </Button>
      {saved ? (
        <p className="mt-2 text-center text-[0.65rem] uppercase tracking-widest text-muted-foreground">
          <Link to="/wishlist" className="underline-offset-4 hover:underline">
            View wishlist
          </Link>
        </p>
      ) : null}
      <p className="mt-3 text-xs leading-6 text-muted-foreground">No payment is taken here. Size preferences are requests, not a confirmation of stock.</p>
    </form>
  );
}