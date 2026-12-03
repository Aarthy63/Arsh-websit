import { Link } from "@tanstack/react-router";
import { ChevronRight, Leaf } from "lucide-react";

import { CatalogueProductImage } from "@/components/store/CatalogueProductImage";
import { shopCategories } from "@/data/products";

export function CategorySidebar() {
  return (
    <aside className="space-y-4">
      <div className="w-full rounded-lg bg-plum text-[0.7rem] font-semibold uppercase tracking-widest text-primary-foreground">
        <span className="flex items-center justify-center gap-2 py-3">
          <Leaf className="size-3.5" />
          Categories
          <Leaf className="size-3.5 scale-x-[-1]" />
        </span>
      </div>
      <ul className="overflow-hidden rounded-lg border border-border bg-card shadow-soft">
        {shopCategories.slice(0, 5).map((category) => (
          <li key={category.id} className="border-b border-border last:border-b-0">
            <Link
              to="/shop"
              search={category.search}
              className="flex items-center gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-secondary/60"
            >
              <div className="size-11 shrink-0 overflow-hidden rounded-md border border-border">
                <CatalogueProductImage photo={category.photo} alt="" loading="lazy" />
              </div>
              <span className="min-w-0 flex-1 font-medium leading-snug">{category.name}</span>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <div className="overflow-hidden rounded-lg border border-border bg-gradient-to-br from-blush via-card to-secondary p-4 shadow-soft">
        <p className="text-center font-serif text-lg text-primary">New season florals</p>
        <p className="mt-1 text-center text-xs text-muted-foreground">Printed lawns &amp; festive edits</p>
        <Link to="/shop" search={{ q: "new" }} className="button-plum mt-4 flex w-full items-center justify-center gap-2 text-xs">
          Explore offers →
        </Link>
      </div>
    </aside>
  );
}