import { Link } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";

import { OrderDetailsSummary } from "@/components/store/OrderDetailsSummary";
import { formatProductPrice, type Product } from "@/data/products";
import { buildListEnquiry, buildWhatsAppUrl } from "@/lib/enquiry";
import type { CartLineDetails } from "@/lib/shopping-storage";

type OrderLine = {
  product: Product;
  details: CartLineDetails;
};

export function OrderPlacedPanel({ lines, onContinueShopping }: { lines: OrderLine[]; onContinueShopping: () => void }) {
  const enquiryItems = lines.map(({ product, details }) => ({
    name: product.name,
    code: product.code,
    details,
  }));

  return (
    <div className="mx-auto max-w-2xl border-2 border-accent/30 bg-secondary/25 p-6 text-center sm:p-8">
      <div className="mx-auto grid size-14 place-items-center rounded-full bg-accent/15 text-accent">
        <Check className="size-7" aria-hidden />
      </div>
      <p className="eyebrow mt-5 text-accent">Order enquiry ready</p>
      <h2 className="font-serif text-3xl">Your order details are saved</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        This is not a confirmed purchase yet. Tap below to send your order details to ARSH on WhatsApp. We will confirm price, stock and delivery with you.
      </p>

      <ul className="mt-8 space-y-4 text-left">
        {lines.map(({ product, details }) => (
          <li key={product.slug} className="border border-border bg-card p-4">
            <p className="text-[0.6rem] uppercase tracking-widest text-muted-foreground">{product.code}</p>
            <p className="mt-1 font-serif text-lg">{product.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{formatProductPrice(product.price)}</p>
            <div className="mt-3">
              <OrderDetailsSummary details={details} />
            </div>
          </li>
        ))}
      </ul>

      <a
        href={buildWhatsAppUrl(buildListEnquiry(enquiryItems))}
        target="_blank"
        rel="noreferrer"
        className="mt-8 flex min-h-13 items-center justify-center gap-2 bg-whatsapp px-5 text-xs font-semibold uppercase tracking-wider text-whatsapp-foreground"
      >
        <MessageCircle className="size-5" /> Send order on WhatsApp
      </a>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <button type="button" onClick={onContinueShopping} className="button-outline min-h-11 px-6">
          Continue shopping
        </button>
        <Link to="/shop" className="button-gold min-h-11 px-6">
          Back to catalogue
        </Link>
      </div>
    </div>
  );
}