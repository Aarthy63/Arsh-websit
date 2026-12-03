import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export type OrderItem = {
  slug: string;
  name: string;
  code: string;
  price: number;
  quantity: number;
  size: string;
};

export type OrderRecord = {
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  shipping_address: string;
  shipping_city: string;
  shipping_postcode: string;
  billing_same_as_shipping: boolean;
  billing_address: string;
  delivery_method: "standard" | "express";
  coupon_code: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  delivery_fee: number;
  total: number;
  payment_method: string;
  payment_status: "pending" | "paid" | "failed";
};

export type PlacedOrder = OrderRecord & { id: string; created_at: string };

export function generateOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.floor(Math.random() * 1296)
    .toString(36)
    .toUpperCase()
    .padStart(2, "0");
  return `ARSH-${stamp}${rand}`;
}

export async function saveOrder(record: OrderRecord): Promise<PlacedOrder> {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error("Order storage is not configured");
  }

  const { data, error } = await supabase
    .from("orders")
    .insert(record)
    .select("id, created_at")
    .single();

  if (error) throw new Error(error.message);
  if (!data) throw new Error("Order was not saved");

  return { ...record, id: data.id, created_at: data.created_at };
}
