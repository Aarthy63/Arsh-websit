import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { OrderTotalsCard } from "@/components/store/OrderTotalsCard";
import { formatProductPrice, getProduct } from "@/data/products";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { loadCheckoutDraft } from "@/lib/checkout-draft";
import { estimateDeliveryFee } from "@/lib/order-totals";
import { defaultCartLineDetails } from "@/lib/shopping-storage";
import { Button } from "@/components/ui/button";
import { CheckCircle2, CreditCard, Landmark, Smartphone, XCircle } from "lucide-react";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [{ title: "Payment | ARSH by Bushraa Sharif" }, { name: "description", content: "Secure payment preview for your ARSH order." }],
  }),
  component: PaymentPage,
});

type PaymentMethod = "upi" | "card" | "netbanking" | "razorpay";
type PaymentPhase = "select" | "processing" | "success" | "failure";

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; icon: typeof Smartphone; hint: string }[] = [
  { id: "upi", label: "UPI", icon: Smartphone, hint: "GPay, PhonePe, Paytm" },
  { id: "card", label: "Credit / Debit card", icon: CreditCard, hint: "Visa, Mastercard, RuPay" },
  { id: "netbanking", label: "Net banking", icon: Landmark, hint: "Major Indian banks" },
  { id: "razorpay", label: "Razorpay checkout", icon: CreditCard, hint: "Preview UI · live gateway on request" },
];

function PaymentPage() {
  const navigate = useNavigate();
  const { cartSlugs, cart } = useShoppingStore();
  const draft = loadCheckoutDraft();
  const [method, setMethod] = useState<PaymentMethod>("razorpay");
  const [phase, setPhase] = useState<PaymentPhase>("select");
  const [txnId, setTxnId] = useState("");

  const lines = cartSlugs
    .map((slug) => {
      const product = getProduct(slug);
      if (!product) return null;
      return { product, details: cart[slug] ?? defaultCartLineDetails(product.category) };
    })
    .filter(Boolean) as { product: NonNullable<ReturnType<typeof getProduct>>; details: ReturnType<typeof defaultCartLineDetails> }[];

  const deliveryFee = estimateDeliveryFee(draft.shippingPostcode, draft.deliveryMethod);
  const totalsItems = lines.map(({ product, details }) => ({ price: product.price, quantity: details.quantity }));

  useEffect(() => {
    if (lines.length === 0) {
      void navigate({ to: "/cart" });
    }
  }, [lines.length, navigate]);

  function simulatePayment(outcome: "success" | "failure") {
    setPhase("processing");
    window.setTimeout(() => {
      if (outcome === "success") {
        setTxnId(`ARSH-${Date.now().toString(36).toUpperCase()}`);
        setPhase("success");
      } else {
        setPhase("failure");
      }
    }, 1600);
  }

  if (lines.length === 0) {
    return null;
  }

  if (phase === "processing") {
    return (
      <div className="page-shell flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-accent border-t-transparent" aria-hidden />
        <h1 className="mt-6 font-serif text-2xl">Processing payment…</h1>
        <p className="mt-2 text-sm text-muted-foreground">Please do not close this page.</p>
      </div>
    );
  }

  if (phase === "success") {
    const whatsappText = `Hi ARSH, I completed checkout preview (Txn ${txnId}). Please confirm my order and payment.`;
    return (
      <div className="page-shell py-16">
        <div className="mx-auto max-w-lg border border-border bg-card p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" strokeWidth={1.5} />
          <h1 className="mt-4 font-serif text-3xl">Payment successful</h1>
          <p className="mt-2 text-sm text-muted-foreground">This is a UI preview. ARSH will confirm stock, delivery and final amount.</p>
          <dl className="mt-6 space-y-2 text-left text-sm">
            <div className="flex justify-between border-b border-border py-2">
              <dt className="text-muted-foreground">Transaction ID</dt>
              <dd className="font-mono text-xs">{txnId}</dd>
            </div>
            <div className="flex justify-between border-b border-border py-2">
              <dt className="text-muted-foreground">Method</dt>
              <dd className="capitalize">{method === "razorpay" ? "Razorpay" : method}</dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-muted-foreground">Customer</dt>
              <dd>{draft.fullName || "—"}</dd>
            </div>
          </dl>
          <Button type="button" className="button-gold mt-8 min-h-12 w-full" onClick={() => void navigate({ to: "/cart", search: { placed: "1" } })}>
            View order confirmation
          </Button>
          <a href={buildWhatsAppUrl(whatsappText)} target="_blank" rel="noreferrer" className="mt-3 block text-[0.65rem] uppercase tracking-widest text-muted-foreground hover:text-foreground">
            Send details on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  if (phase === "failure") {
    return (
      <div className="page-shell py-16">
        <div className="mx-auto max-w-lg border border-border bg-card p-8 text-center">
          <XCircle className="mx-auto h-12 w-12 text-destructive" strokeWidth={1.5} />
          <h1 className="mt-4 font-serif text-3xl">Payment failed</h1>
          <p className="mt-2 text-sm text-muted-foreground">No charge was made in this preview. Try again or message ARSH on WhatsApp.</p>
          <Button type="button" className="button-gold mt-8 min-h-12 w-full" onClick={() => setPhase("select")}>
            Try again
          </Button>
          <Link to="/checkout" className="mt-3 block text-[0.65rem] uppercase tracking-widest text-muted-foreground hover:text-foreground">
            Back to checkout
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell py-12 sm:py-16">
      <p className="eyebrow text-center text-muted-foreground">Payment</p>
      <h1 className="display-title mt-3 text-center text-4xl sm:text-5xl">Select payment method</h1>
      <p className="mx-auto mt-4 max-w-xl text-center text-sm text-muted-foreground">
        Razorpay-style checkout UI for demonstration. Live payment requires backend setup; until then, complete your order via WhatsApp after placing.
      </p>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div className="space-y-6">
          <section className="border border-border bg-card p-5 sm:p-7">
            <h2 className="font-serif text-2xl">Payment selection</h2>
            <div className="mt-5 space-y-2">
              {PAYMENT_OPTIONS.map((option) => {
                const Icon = option.icon;
                return (
                  <label key={option.id} className="flex cursor-pointer items-center gap-4 border border-border p-4 has-[:checked]:border-accent has-[:checked]:bg-muted/30">
                    <input type="radio" name="pay" checked={method === option.id} onChange={() => setMethod(option.id)} />
                    <Icon className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.5} />
                    <span>
                      <span className="block text-sm font-medium">{option.label}</span>
                      <span className="text-xs text-muted-foreground">{option.hint}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {method === "upi" ? (
            <section className="border border-border bg-card p-5 sm:p-7">
              <h3 className="font-serif text-xl">UPI ID</h3>
              <input placeholder="yourname@upi" className="mt-3 min-h-11 w-full border border-input px-3 text-sm" />
            </section>
          ) : null}

          {method === "card" ? (
            <section className="border border-dashed border-border bg-muted/20 p-5 sm:p-7">
              <h3 className="font-serif text-xl">Card details (preview)</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <input placeholder="Card number" className="min-h-11 border border-input bg-background px-3 text-sm sm:col-span-2" disabled />
                <input placeholder="MM / YY" className="min-h-11 border border-input bg-background px-3 text-sm" disabled />
                <input placeholder="CVV" className="min-h-11 border border-input bg-background px-3 text-sm" disabled />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Disabled in preview — use Razorpay when integrated.</p>
            </section>
          ) : null}

          {method === "netbanking" ? (
            <section className="border border-border bg-card p-5 sm:p-7">
              <label className="text-xs font-medium uppercase tracking-wider">Select bank</label>
              <select className="mt-2 min-h-11 w-full border border-input bg-background px-3 text-sm">
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>State Bank of India</option>
                <option>Axis Bank</option>
              </select>
            </section>
          ) : null}

          {method === "razorpay" ? (
            <section className="border border-accent/40 bg-gradient-to-br from-muted/40 to-card p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl">Razorpay secure checkout</h3>
                  <p className="mt-1 text-xs text-muted-foreground">Cards · UPI · Netbanking · Wallets</p>
                </div>
                <span className="rounded bg-[#072654] px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white">Razorpay</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Clicking Pay now opens a simulated gateway step. Production uses server-side order creation and Razorpay Checkout.</p>
            </section>
          ) : null}

          <section className="border border-border bg-card p-5 sm:p-7">
            <h2 className="font-serif text-2xl">Shipping snapshot</h2>
            <p className="mt-3 text-sm text-muted-foreground">{draft.fullName || "Guest"} · {draft.phone || "—"}</p>
            <p className="mt-1 text-sm">{draft.shippingAddress || "—"}</p>
            <p className="text-sm">
              {draft.shippingCity} {draft.shippingPostcode}
            </p>
          </section>
        </div>

        <div className="space-y-4 lg:sticky lg:top-28">
          <OrderTotalsCard
            items={totalsItems}
            couponCode={draft.couponCode}
            deliveryFee={deliveryFee}
            itemCount={lines.length}
            action={
              <>
                <Button type="button" className="button-gold min-h-13 w-full" onClick={() => simulatePayment("success")}>
                  Pay now
                </Button>
                <Button type="button" variant="outline" className="mt-2 min-h-11 w-full rounded-none" onClick={() => simulatePayment("failure")}>
                  Simulate failure (preview)
                </Button>
                <Link to="/checkout" className="mt-3 block text-center text-[0.65rem] uppercase tracking-widest text-muted-foreground hover:text-foreground">
                  Back to checkout
                </Link>
              </>
            }
          />
          <p className="text-center text-[0.65rem] text-muted-foreground">
            Order total preview: {formatProductPrice(totalsItems.reduce((s, i) => s + i.price * i.quantity, 0) + deliveryFee)}
          </p>
        </div>
      </div>
    </div>
  );
}