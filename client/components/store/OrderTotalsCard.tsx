import { formatProductPrice } from "@/data/products";
import { calculateOrderTotals } from "@/lib/order-totals";

type OrderTotalsCardProps = {
  items: { price: number; quantity: number }[];
  couponCode: string;
  deliveryFee: number | null;
  itemCount: number;
  action?: React.ReactNode;
};

export function OrderTotalsCard({ items, couponCode, deliveryFee, itemCount, action }: OrderTotalsCardProps) {
  const totals = calculateOrderTotals(items, couponCode, deliveryFee);

  return (
    <aside className="border border-border bg-secondary/40 p-6">
      <h2 className="font-serif text-2xl">Order summary</h2>
      <p className="mt-2 text-xs text-muted-foreground">
        {itemCount} {itemCount === 1 ? "item" : "items"}
      </p>
      <dl className="mt-5 space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd>{formatProductPrice(totals.subtotal)}</dd>
        </div>
        {totals.discount > 0 ? (
          <div className="flex justify-between gap-4 text-accent">
            <dt>Coupon ({totals.discountPercent}%)</dt>
            <dd>−{formatProductPrice(totals.discount)}</dd>
          </div>
        ) : null}
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Delivery</dt>
          <dd>{deliveryFee == null ? "Add postcode" : formatProductPrice(totals.delivery)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-border pt-3 font-medium">
          <dt>Total</dt>
          <dd className="font-serif text-xl">{formatProductPrice(totals.total)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">Final amount confirmed by ARSH before payment or dispatch.</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </aside>
  );
}