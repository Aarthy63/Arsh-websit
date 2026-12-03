/*
# Create orders table for ARSH storefront checkout

1. New Tables
- `orders`
  - `id` (uuid, primary key, auto-generated)
  - `order_number` (text, unique, not null) — human-readable reference like ARSH-XXXXXX shown to the customer
  - `customer_name` (text, not null)
  - `customer_phone` (text, not null)
  - `customer_email` (text, not null, default '')
  - `shipping_address` (text, not null)
  - `shipping_city` (text, not null)
  - `shipping_postcode` (text, not null)
  - `billing_same_as_shipping` (boolean, not null, default true)
  - `billing_address` (text, not null, default '')
  - `delivery_method` (text, not null) — 'standard' or 'express'
  - `coupon_code` (text, not null, default '')
  - `items` (jsonb, not null) — array of { slug, name, code, price, quantity, size }
  - `subtotal` (integer, not null) — in rupees
  - `discount` (integer, not null)
  - `delivery_fee` (integer, not null)
  - `total` (integer, not null)
  - `payment_method` (text, not null) — 'upi' | 'card' | 'netbanking' | 'razorpay'
  - `payment_status` (text, not null, default 'pending') — 'pending' | 'paid' | 'failed'
  - `status` (text, not null, default 'new') — fulfilment status managed by admin
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `orders`.
- Grant SELECT, INSERT, UPDATE to `anon, authenticated` (single-tenant store, no customer sign-in).
- INSERT is open to shoppers placing an order (WITH CHECK true).
- SELECT and UPDATE are intentionally blocked for anon/authenticated (zero-row policies):
  customer browsers may create orders but never read or modify anyone's orders.
  Admin reads orders through an edge function using the service role key.
- Grant service_role full access for the admin edge function.

3. Notes
- This is a single-tenant storefront with no customer accounts, so no user_id columns.
- Amounts are whole rupees (integers) to match the catalogue price format.
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text NOT NULL DEFAULT '',
  shipping_address text NOT NULL,
  shipping_city text NOT NULL,
  shipping_postcode text NOT NULL,
  billing_same_as_shipping boolean NOT NULL DEFAULT true,
  billing_address text NOT NULL DEFAULT '',
  delivery_method text NOT NULL DEFAULT 'standard',
  coupon_code text NOT NULL DEFAULT '',
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  subtotal integer NOT NULL DEFAULT 0,
  discount integer NOT NULL DEFAULT 0,
  delivery_fee integer NOT NULL DEFAULT 0,
  total integer NOT NULL DEFAULT 0,
  payment_method text NOT NULL DEFAULT 'razorpay',
  payment_status text NOT NULL DEFAULT 'pending',
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON orders TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON orders TO service_role;

DROP POLICY IF EXISTS "Anyone can place an order" ON orders;
CREATE POLICY "Anyone can place an order"
ON orders FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Orders are read only via service role" ON orders;
CREATE POLICY "Orders are read only via service role"
ON orders FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Orders are updated only via service role" ON orders;
CREATE POLICY "Orders are updated only via service role"
ON orders FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders (created_at DESC);
