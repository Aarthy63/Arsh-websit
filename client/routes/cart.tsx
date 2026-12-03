import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ShoppingBag, Trash2 } from "lucide-react";

import { CartLineEditor } from "@/components/store/CartLineEditor";
import { CouponField } from "@/components/store/CouponField";
import { OrderPlacedPanel } from "@/components/store/OrderPlacedPanel";
import { OrderTotalsCard } from "@/components/store/OrderTotalsCard";
import { catalogueProductImageClass } from "@/lib/catalogue-assets";
import { formatProductPrice, getProduct, productPhoto, type Product } from "@/data/products";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { parseOrderPlaced } from "@/lib/cart-search";
import { loadCheckoutDraft, saveCheckoutDraft } from "@/lib/checkout-draft";
import { estimateDeliveryFee } from "@/lib/order-totals";
import { defaultCartLineDetails, type CartLineDetails } from "@/lib/shopping-storage";
import { Button } from "@/components/ui/button";

type CartSearch = { placed?: "1" };

export const Route = createFileRoute("/cart")({
  validateSearch: (search): CartSearch => {
    const placed = parseOrderPlaced(search.placed);
    return placed ? { placed } : {};
  },
  head: () => ({
    meta: [
      { title: "Cart & order details | ARSH by Bushraa Sharif" },
      {
        name: "description",
        content: "Review your ARSH selection, add size and delivery preferences, then place your order enquiry.",
      },
    ],
  }),
  component: CartPage,
});

type CartLine = { product: Product; details: CartLineDetails };

function CartPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/cart" });
  const { cartSlugs, cart, updateCartLine, removeFromCart, clearCart } = useShoppingStore();
  const orderPlaced = search.placed === "1";
  const [couponCode, setCouponCode] = useState(() => loadCheckoutDraft().couponCode);

  const lines: CartLine[] = [];
  for (const slug of cartSlugs) {
    const product = getProduct(slug);
    if (!product) continue;
    lines.push({ product, details: cart[slug] ?? defaultCartLineDetails(product.category) });
  }

  const totalsItems = lines.map(({ product, details }) => ({ price: product.price, quantity: details.quantity }));
  const deliveryPostcode = lines.find((line) => line.details.postcode.trim())?.details.postcode ?? "";
  const deliveryFee = estimateDeliveryFee(deliveryPostcode, loadCheckoutDraft().deliveryMethod);

  function applyCoupon(code: string) {
    setCouponCode(code);
    saveCheckoutDraft({ ...loadCheckoutDraft(), couponCode: code });
  }

  function markOrderPlaced() {
    void navigate({ search: { placed: "1" }, replace: true });
  }

  function editOrder() {
    void navigate({ search: {}, replace: true });
  }

  if (orderPlaced && lines.length > 0) {
    return (
      <div className="page-shell py-12 sm:py-16">
        <OrderPlacedPanel lines={lines} onContinueShopping={editOrder} />
      </div>
    );
  }

  return (
    <div className="page-shell py-12 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow text-muted-foreground">Your catalogue cart</p>
        <h1 className="display-title mt-3 text-4xl sm:text-5xl">Cart & order details</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Update size, quantity and delivery notes, apply a preview coupon, then proceed to checkout and payment (UI preview) or place a WhatsApp enquiry.
        </p>
      </div>

      {lines.length === 0 ? (
        <div className="mx-auto mt-14 flex max-w-md flex-col items-center text-center">
          <ShoppingBag className="size-10 text-muted-foreground" strokeWidth={1.25} />
          <h2 className="mt-5 font-serif text-2xl">Your cart is empty</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Browse the collection and add styles you want to order or ask about.</p>
          <Link to="/shop" className="button-gold mt-6">
            Explore catalogue
          </Link>
        </div>
      ) : (
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
          <div className="space-y-8">
            {lines.map(({ product, details }) => (
              <article key={product.slug} className="border border-border bg-card p-5 sm:p-7">
                <div className="flex flex-col gap-5 sm:flex-row">
                  <Link to="/products/$slug" params={{ slug: product.slug }} className="w-full max-w-[9rem] shrink-0">
                    <img
                      src={productPhoto(product.photos[0] ?? 1)}
                      alt={product.name}
                      className={`aspect-[3/4] w-full bg-muted ${catalogueProductImageClass}`}
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.6rem] uppercase tracking-widest text-muted-foreground">{product.code}</p>
                    <Link to="/products/$slug" params={{ slug: product.slug }} className="mt-1 block font-serif text-xl">
                      {product.name}
                    </Link>
                    <p className="mt-2 text-sm">
                      {formatProductPrice(product.price)}{" "}
                      <span className="text-muted-foreground">× {details.quantity}</span>
                      <span className="text-muted-foreground"> = </span>
                      <span className="font-medium">{formatProductPrice(product.price * details.quantity)}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.slug)}
                      className="mt-3 inline-flex items-center gap-1.5 text-[0.65rem] uppercase tracking-wider text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" /> Remove from cart
                    </button>
                    <div className="mt-6 border-t border-border pt-6">
                      <CartLineEditor
                        product={product}
                        details={details}
                        onChange={(patch) => updateCartLine(product.slug, patch)}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-4 lg:sticky lg:top-28">
            <div className="border border-border bg-card p-5">
              <CouponField value={couponCode} onChange={applyCoupon} />
            </div>
            <OrderTotalsCard
              items={totalsItems}
              couponCode={couponCode}
              deliveryFee={deliveryFee}
              itemCount={lines.length}
              action={
                <>
                  <Button type="button" asChild className="button-gold min-h-13 w-full">
                    <Link to="/checkout">Proceed to checkout</Link>
                  </Button>
                  <Button type="button" className="mt-3 min-h-12 w-full rounded-none" variant="outline" onClick={markOrderPlaced}>
                    Place order (WhatsApp step)
                  </Button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="mt-4 w-full text-center text-[0.65rem] uppercase tracking-wider text-muted-foreground hover:text-destructive"
                  >
                    Clear cart
                  </button>
                </>
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}