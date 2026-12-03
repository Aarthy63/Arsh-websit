import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { CouponField } from "@/components/store/CouponField";
import { OrderTotalsCard } from "@/components/store/OrderTotalsCard";
import { formatProductPrice, getProduct, type Product } from "@/data/products";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { loadCheckoutDraft, saveCheckoutDraft, type CheckoutDraft } from "@/lib/checkout-draft";
import { estimateDeliveryFee } from "@/lib/order-totals";
import { defaultCartLineDetails } from "@/lib/shopping-storage";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [{ title: "Checkout | ARSH by Bushraa Sharif" }, { name: "description", content: "Enter shipping details and review your ARSH order." }],
  }),
  component: CheckoutPage,
});

const fieldClass = "mt-2 min-h-11 w-full border border-input bg-background px-3 text-sm outline-none focus:border-accent";

function CheckoutPage() {
  const navigate = useNavigate();
  const { cartSlugs, cart } = useShoppingStore();
  const [draft, setDraft] = useState<CheckoutDraft>(() => loadCheckoutDraft());

  const lines = cartSlugs
    .map((slug) => {
      const product = getProduct(slug);
      if (!product) return null;
      return { product, details: cart[slug] ?? defaultCartLineDetails(product.category) };
    })
    .filter(Boolean) as { product: Product; details: ReturnType<typeof defaultCartLineDetails> }[];

  useEffect(() => {
    saveCheckoutDraft(draft);
  }, [draft]);

  const deliveryFee = estimateDeliveryFee(draft.shippingPostcode || lines[0]?.details.postcode || "", draft.deliveryMethod);
  const totalsItems = lines.map(({ product, details }) => ({ price: product.price, quantity: details.quantity }));

  if (lines.length === 0) {
    return (
      <div className="page-shell py-20 text-center">
        <h1 className="font-serif text-3xl">Checkout</h1>
        <p className="mt-3 text-sm text-muted-foreground">Your cart is empty.</p>
        <Link to="/shop" className="button-gold mt-6 inline-flex">
          Browse catalogue
        </Link>
      </div>
    );
  }

  function update(patch: Partial<CheckoutDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function continueToPayment() {
    saveCheckoutDraft(draft);
    void navigate({ to: "/payment" });
  }

  return (
    <div className="page-shell py-12 sm:py-16">
      <p className="eyebrow text-muted-foreground text-center">Checkout</p>
      <h1 className="display-title mt-3 text-center text-4xl sm:text-5xl">Customer & delivery details</h1>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div className="space-y-8">
          <section className="border border-border bg-card p-5 sm:p-7">
            <h2 className="font-serif text-2xl">Customer details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-xs sm:col-span-2">
                Full name
                <input value={draft.fullName} onChange={(e) => update({ fullName: e.target.value })} className={fieldClass} autoComplete="name" />
              </label>
              <label className="text-xs">
                Phone
                <input value={draft.phone} onChange={(e) => update({ phone: e.target.value })} className={fieldClass} autoComplete="tel" />
              </label>
              <label className="text-xs">
                Email
                <input value={draft.email} onChange={(e) => update({ email: e.target.value })} className={fieldClass} autoComplete="email" />
              </label>
            </div>
          </section>

          <section className="border border-border bg-card p-5 sm:p-7">
            <h2 className="font-serif text-2xl">Shipping address</h2>
            <div className="mt-5 grid gap-4">
              <label className="text-xs">
                Address
                <textarea value={draft.shippingAddress} onChange={(e) => update({ shippingAddress: e.target.value })} rows={3} className={`${fieldClass} py-3`} autoComplete="street-address" />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs">
                  City
                  <input value={draft.shippingCity} onChange={(e) => update({ shippingCity: e.target.value })} className={fieldClass} autoComplete="address-level2" />
                </label>
                <label className="text-xs">
                  Postcode
                  <input value={draft.shippingPostcode} onChange={(e) => update({ shippingPostcode: e.target.value })} className={fieldClass} autoComplete="postal-code" />
                </label>
              </div>
            </div>
          </section>

          <section className="border border-border bg-card p-5 sm:p-7">
            <h2 className="font-serif text-2xl">Billing address</h2>
            <label className="mt-4 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={draft.billingSameAsShipping} onChange={(e) => update({ billingSameAsShipping: e.target.checked })} />
              Same as shipping
            </label>
            {!draft.billingSameAsShipping ? (
              <label className="mt-4 block text-xs">
                Billing address
                <textarea value={draft.billingAddress} onChange={(e) => update({ billingAddress: e.target.value })} rows={3} className={`${fieldClass} py-3`} />
              </label>
            ) : null}
          </section>

          <section className="border border-border bg-card p-5 sm:p-7">
            <h2 className="font-serif text-2xl">Delivery method</h2>
            <div className="mt-4 space-y-2">
              {(
                [
                  { id: "standard", label: "Standard delivery (preview ₹99)", note: "5–7 business days · confirm with ARSH" },
                  { id: "express", label: "Express delivery (preview ₹199)", note: "2–4 business days · confirm with ARSH" },
                ] as const
              ).map((option) => (
                <label key={option.id} className="flex cursor-pointer gap-3 border border-border p-3 has-[:checked]:border-accent">
                  <input
                    type="radio"
                    name="delivery"
                    checked={draft.deliveryMethod === option.id}
                    onChange={() => update({ deliveryMethod: option.id })}
                  />
                  <span>
                    <span className="block text-sm font-medium">{option.label}</span>
                    <span className="text-xs text-muted-foreground">{option.note}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="border border-border bg-card p-5 sm:p-7">
            <h2 className="font-serif text-2xl">Order items</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {lines.map(({ product, details }) => (
                <li key={product.slug} className="flex justify-between gap-4 border-b border-border pb-3">
                  <span>
                    {product.name} <span className="text-muted-foreground">× {details.quantity}</span>
                  </span>
                  <span>{formatProductPrice(product.price * details.quantity)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-4 lg:sticky lg:top-28">
          <div className="border border-border bg-card p-5">
            <CouponField value={draft.couponCode} onChange={(couponCode) => update({ couponCode })} />
          </div>
          <OrderTotalsCard
            items={totalsItems}
            couponCode={draft.couponCode}
            deliveryFee={deliveryFee}
            itemCount={lines.length}
            action={
              <>
                <Button type="button" className="button-gold min-h-13 w-full" onClick={continueToPayment}>
                  Continue to payment
                </Button>
                <Link to="/cart" className="mt-3 block text-center text-[0.65rem] uppercase tracking-widest text-muted-foreground hover:text-foreground">
                  Back to cart
                </Link>
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}