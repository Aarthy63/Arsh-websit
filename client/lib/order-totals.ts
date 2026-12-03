import { formatProductPrice } from "@/data/products";

export function estimateDeliveryFee(postcode: string, method: "standard" | "express") {
  const trimmed = postcode.trim();
  if (!trimmed) return null;
  return method === "express" ? 199 : 99;
}

export function couponDiscountPercent(code: string) {
  const normalized = code.trim().toUpperCase();
  if (normalized === "ARSH10") return 10;
  if (normalized === "WELCOME5") return 5;
  return 0;
}

export function calculateOrderTotals(items: { price: number; quantity: number }[], couponCode: string, deliveryFee: number | null) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountPercent = couponDiscountPercent(couponCode);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const delivery = deliveryFee ?? 0;
  const total = Math.max(0, subtotal - discount + delivery);
  return { subtotal, discount, discountPercent, delivery, total };
}

export function formatTotalsLine(label: string, amount: number) {
  return { label, value: formatProductPrice(amount) };
}