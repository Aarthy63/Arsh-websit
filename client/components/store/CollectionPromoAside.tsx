import { Link } from "@tanstack/react-router";

import { CatalogueProductImage } from "@/components/store/CatalogueProductImage";

export function CollectionPromoAside() {
  return (
    <aside className="hidden overflow-hidden rounded-lg border border-border bg-gradient-to-b from-blush/80 to-card shadow-soft xl:block">
      <div className="bg-blush/40 px-4 py-6 text-center">
        <p className="font-serif text-2xl leading-tight text-primary">Fashion for every you</p>
        <p className="mt-2 text-xs text-muted-foreground">Stitched &amp; unstitched by ARSH</p>
        <span className="mx-auto mt-5 grid size-24 place-items-center rounded-full bg-plum text-center text-xs font-semibold uppercase leading-snug text-primary-foreground shadow-lift">
          Festive
          <br />
          edit
        </span>
      </div>
      <div className="aspect-[3/4] w-full">
        <CatalogueProductImage photo={11} alt="" loading="lazy" />
      </div>
      <div className="p-4">
        <Link to="/shop" search={{ q: "festive" }} className="button-plum flex w-full items-center justify-center gap-2 text-xs">
          Shop now →
        </Link>
      </div>
    </aside>
  );
}