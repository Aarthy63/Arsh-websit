import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";

import { ProductCard } from "@/components/store/ProductCard";
import { collections, getCollectionId, type CollectionId, type Product } from "@/data/products";
import { useCatalogue } from "@/hooks/use-catalogue";
import { buildWhatsAppUrl } from "@/lib/enquiry";

export const Route = createFileRoute("/catalogue")({
  head: () => ({
    meta: [
      { title: "Full Catalogue | ARSH by Bushraa Sharif" },
      { name: "description", content: "Browse the complete ARSH by Bushraa Sharif catalogue: every stitched and unstitched style with product code, colour and sample price." },
      { property: "og:title", content: "Full Catalogue | ARSH by Bushraa Sharif" },
      { property: "og:description", content: "Every style in one place, grouped by collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CataloguePage,
});

function CataloguePage() {
  const { products } = useCatalogue();

  return (
    <>
      <section className="border-b border-border bg-secondary py-10 text-center sm:py-14">
        <p className="eyebrow text-gold">Every style in one place</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">Catalogue</h1>
        <p className="mx-auto mt-4 max-w-xl px-5 text-sm leading-7 text-muted-foreground">
          All {products.length} styles with their product codes, colours and sample prices, grouped by collection. Prices shown are preview prices — confirm current pricing before ordering.
        </p>
      </section>

      <div className="page-shell space-y-16 py-12 sm:space-y-20 sm:py-16">
        {collections.map((collection) => {
          const items = products.filter((product) => getCollectionId(product) === collection.id);
          if (!items.length) return null;
          return <CatalogueSection key={collection.id} collectionId={collection.id} name={collection.name} subtitle={collection.subtitle} products={items} />;
        })}

        <section className="border border-border bg-card px-6 py-10 text-center sm:px-10">
          <MessageCircle className="mx-auto size-7 text-accent" strokeWidth={1.4} />
          <h2 className="display-title mt-4 text-3xl sm:text-4xl">Need a specific style or size?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
            Send us the product code — for example ARSH-001 — and we will confirm current price, available options, fabric and delivery.
          </p>
          <a
            href={buildWhatsAppUrl("Hello ARSH by Bushraa Sharif, I would like the latest catalogue and current prices for your stitched and unstitched collections.")}
            target="_blank"
            rel="noreferrer"
            className="button-gold mt-7"
          >
            Request the catalogue on WhatsApp <ArrowRight className="size-4" />
          </a>
        </section>
      </div>
    </>
  );
}

function CatalogueSection({
  collectionId,
  name,
  subtitle,
  products,
}: {
  collectionId: CollectionId;
  name: string;
  subtitle: string;
  products: Product[];
}) {
  return (
    <section id={collectionId} aria-labelledby={`catalogue-${collectionId}`}>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="eyebrow text-muted-foreground">
            {products.length} {products.length === 1 ? "style" : "styles"}
          </p>
          <h2 id={`catalogue-${collectionId}`} className="display-title mt-2 text-3xl sm:text-4xl">{name}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <Link
          to="/shop"
          search={{ collection: collectionId }}
          className="inline-flex items-center gap-2 border-b border-foreground pb-2 text-[0.65rem] font-medium uppercase tracking-widest"
        >
          Shop this collection <ArrowRight className="size-3.5" />
        </Link>
      </div>
      <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} cartSearchFrom="/shop" />
        ))}
      </div>
    </section>
  );
}
