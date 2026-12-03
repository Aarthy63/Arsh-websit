import { Minus, Plus } from "lucide-react";

import { formatProductPrice, type Product } from "@/data/products";
import type { CartLineDetails } from "@/lib/shopping-storage";
import { Button } from "@/components/ui/button";

const controlClass = "min-h-11 w-full border border-input bg-background px-3 text-sm outline-none focus:border-accent";

type CartLineEditorProps = {
  product: Product;
  details: CartLineDetails;
  onChange: (patch: Partial<CartLineDetails>) => void;
  compact?: boolean;
};

export function CartLineEditor({ product, details, onChange, compact = false }: CartLineEditorProps) {
  const sizeOptions =
    product.category === "stitched"
      ? ["Confirm my size", "XS", "S", "M", "L", "XL", "XXL"]
      : ["Unstitched fabric", "Ask about stitching"];

  return (
    <div className={`grid gap-4 ${compact ? "mt-3 rounded-none border border-border bg-secondary/30 p-3 sm:grid-cols-2" : ""}`}>
      <p className={`text-[0.65rem] font-semibold uppercase tracking-widest text-accent ${compact ? "sm:col-span-2" : ""}`}>Edit order details</p>
      <label className="text-xs">
        {product.category === "stitched" ? "Preferred size" : "Stitching preference"}
        <select
          aria-label={`Preferred size for ${product.name}`}
          value={details.size}
          onChange={(event) => onChange({ size: event.target.value })}
          className={`${controlClass} mt-2`}
        >
          {sizeOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <div>
        <p className="text-xs">Quantity</p>
        <div className="mt-2 flex h-11 items-center border border-input">
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className="size-10 rounded-none"
            aria-label={`Decrease quantity for ${product.name}`}
            disabled={details.quantity === 1}
            onClick={() => onChange({ quantity: Math.max(1, details.quantity - 1) })}
          >
            <Minus />
          </Button>
          <output aria-label="Order quantity" className="w-9 text-center text-sm">
            {details.quantity}
          </output>
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className="size-10 rounded-none"
            aria-label={`Increase quantity for ${product.name}`}
            onClick={() => onChange({ quantity: details.quantity + 1 })}
          >
            <Plus />
          </Button>
        </div>
        <p className="mt-2 text-xs leading-5 text-muted-foreground" aria-live="polite">
          Amount:{" "}
          <span className="font-serif text-base text-foreground">
            {formatProductPrice(product.price * details.quantity)}
          </span>
          <span className="text-muted-foreground"> · {formatProductPrice(product.price)} each</span>
        </p>
      </div>
      <label className={`text-xs ${compact ? "sm:col-span-2" : ""}`}>
        Delivery postcode (optional)
        <input
          value={details.postcode}
          onChange={(event) => onChange({ postcode: event.target.value })}
          autoComplete="postal-code"
          placeholder="For a delivery quote"
          className={`${controlClass} mt-2`}
        />
      </label>
      <label className={`text-xs ${compact ? "sm:col-span-2" : ""}`}>
        Measurements or special requests (optional)
        <textarea
          value={details.notes}
          onChange={(event) => onChange({ notes: event.target.value })}
          rows={compact ? 2 : 3}
          placeholder="Any questions about this outfit?"
          className={`${controlClass} mt-2 py-3`}
        />
      </label>
    </div>
  );
}