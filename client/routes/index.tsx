import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf } from "lucide-react";

import { CategorySidebar } from "@/components/store/CategorySidebar";
import { CollectionPromoAside } from "@/components/store/CollectionPromoAside";
import { ProductCard } from "@/components/store/ProductCard";
import { CatalogueProductImage } from "@/components/store/CatalogueProductImage";
import { useCatalogue } from "@/hooks/use-catalogue";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARSH by Bushraa Sharif | Stitched & Unstitched Ethnic Wear" },
      {
        name: "description",
        content: "Everyday elegance, beautifully woven — browse stitched lawn, formals and unstitched fabric. Enquire on WhatsApp.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { products } = useCatalogue();

  return (
    <>
      <section className="border-b border-border bg-gradient-to-r from-blush via-card to-blush/40">
        <div className="page-shell grid gap-8 py-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:py-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">ARSH by Bushraa Sharif</p>
            <h1 className="display-title mt-4 text-4xl text-primary sm:text-5xl">
              Everyday elegance,
              <br />
              beautifully woven
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              Stitched sets, festive formals and unstitched lawn — curated with care. Confirm sizes and pricing on WhatsApp.
            </p>
            <Link to="/shop" className="button-plum mt-6 inline-flex">
              Shop the collection <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
            <div className="aspect-[16/10] w-full sm:aspect-[5/3]">
              <CatalogueProductImage photo={8} alt="ARSH collection" loading="eager" />
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell py-10 lg:py-14">
        <SectionHeading />
        <div className="mt-8 grid gap-8 lg:grid-cols-[14rem_1fr_14rem] xl:grid-cols-[16rem_1fr_16rem]">
          <div className="hidden lg:block">
            <CategorySidebar />
          </div>
          <div className="min-w-0">
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2 lg:hidden">
              <Link to="/shop" className="button-plum text-xs">
                All categories
              </Link>
              <Link to="/shop" search={{ q: "new" }} className="rounded-full border border-border px-4 py-2 text-xs font-medium">
                New arrivals
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product, index) => (
                <ProductCard key={product.slug} product={product} priority={index < 4} showcase />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link to="/shop" className="button-plum inline-flex">
                View full catalogue <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <CollectionPromoAside />
        </div>
      </section>
    </>
  );
}

function SectionHeading() {
  return (
    <div className="flex items-center justify-center gap-3">
      <Leaf className="size-4 text-primary" aria-hidden />
      <h2 className="display-title text-center text-3xl text-primary sm:text-4xl">Our collection</h2>
      <Leaf className="size-4 scale-x-[-1] text-primary" aria-hidden />
    </div>
  );
}