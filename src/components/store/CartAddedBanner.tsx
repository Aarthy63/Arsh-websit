import { Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CartAddedBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="mb-6 flex flex-col gap-3 border border-accent/40 bg-accent/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between" role="status">
      <p className="inline-flex items-center gap-2 text-sm">
        <Check className="size-4 shrink-0 text-accent" aria-hidden />
        Added to your cart. Review order details before sending on WhatsApp.
      </p>
      <div className="flex flex-wrap gap-2">
        <Link to="/cart" className="button-gold min-h-10 px-4 text-[0.65rem]">
          View cart
        </Link>
        <Button type="button" variant="outline" className="min-h-10 rounded-none" onClick={onDismiss}>
          <X className="size-4" /> Dismiss
        </Button>
      </div>
    </div>
  );
}