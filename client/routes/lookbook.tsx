import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CatalogueProductImage } from "@/components/store/CatalogueProductImage";
import { displayForPhoto, formatProductPrice, galleryPhotosForProduct } from "@/data/products";
import { useCatalogue } from "@/hooks/use-catalogue";

export const Route = createFileRoute("/lookbook")({
  head: () => ({
    meta: [
      { title: "Model Catalogue & Lookbook | ARSH by Bushraa Sharif" },
      { name: "description", content: "See every uploaded ARSH by Bushraa Sharif photograph in a large lookbook gallery, then open the style for prices, sizes and enquiries." },
      { property: "og:title", content: "Model Catalogue & Lookbook | ARSH by Bushraa Sharif" },
      { property: "og:description", content: "Every catalogue photograph, grouped by style." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LookbookPage,
});

function LookbookPage() {
  const { products } = useCatalogue();
  const looks = products.flatMap((product) =>
    galleryPhotosForProduct(product).map((photo) => ({ product, photo, view: displayForPhoto(product, photo) })),
  );

  return (
    <>
      <section className="bg-primary py-16 text-center text-primary-foreground sm:py-20">
        <p className="eyebrow text-gold">Model catalogue</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">Lookbook</h1>
        <p className="mx-auto mt-4 max-w-xl px-5 text-sm leading-7 text-primary-foreground/70">
          Every uploaded catalogue photograph, shown large and grouped by style. Open any look to see its price, details and enquiry options.
        </p>
      </section>

      <div className="page-shell py-12 sm:py-16">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {looks.map(({ product, photo, view }, index) => (
            <figure key={`${product.slug}-${photo}`} className="mb-5 break-inside-avoid">
              <Link to="/products/$slug" params={{ slug: product.slug }} className="group block overflow-hidden bg-muted transition duration-700 ease-out hover:scale-[1.01]">
                <CatalogueProductImage
                  photo={photo}
                  alt={`${product.name} — ${view.caption}`}
                  loading={index < 3 ? "eager" : "lazy"}
                />
              </Link>
              <figcaption className="mt-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">{view.caption}</p>
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="mt-1 inline-flex items-center gap-1.5 font-serif text-lg leading-6 hover:text-muted-foreground"
                  >
                    {product.name}
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
                <p className="shrink-0 text-sm font-medium">{formatProductPrice(product.price)}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 border-t border-border pt-10">
          <Link to="/catalogue" className="button-gold">Open the full catalogue</Link>
          <Link to="/shop" className="button-outline">Shop every style</Link>
        </div>
      </div>
    </>
  );
}
