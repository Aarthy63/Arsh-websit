import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

import { CatalogueProductImage } from "@/components/store/CatalogueProductImage";
import { CartAddedBanner } from "@/components/store/CartAddedBanner";
import { ProductCard } from "@/components/store/ProductCard";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { parseCartSearch } from "@/lib/cart-search";
import {
  formatProductPrice,
  galleryPhotosForProduct,
  getCollectionId,
  getProduct,
  getProductDetails,
} from "@/data/products";
import { useCatalogue } from "@/hooks/use-catalogue";
import { ProductOrderOptions } from "@/components/store/ProductOrderOptions";
import { StockBadge } from "@/components/store/StockBadge";
import { Button } from "@/components/ui/button";

type ProductSearch = { cart?: "open" | "added" };

export const Route = createFileRoute("/products/$slug")({
  validateSearch: (search): ProductSearch => {
    const cart = parseCartSearch(search.cart);
    return cart ? { cart } : {};
  },
  loader: ({ params }) => ({ slug: params.slug }),
  head: ({ params }) => {
    const product = getProduct(params.slug);
    return {
      meta: [
        { title: product ? `${product.name} | ARSH by Bushraa Sharif` : "Product Unavailable | ARSH" },
        { name: "description", content: product?.description ?? "Explore the ARSH by Bushraa Sharif collection." },
        { property: "og:title", content: product?.name ?? "ARSH Product" },
        { property: "og:description", content: product?.description ?? "Explore the ARSH collection." },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/products/$slug" });
  const { products, getProduct: getLiveProduct } = useCatalogue();
  const product = getLiveProduct(slug) ?? getProduct(slug);
  const { setCartOpen } = useShoppingStore();
  const [selectedPhoto, setSelectedPhoto] = useState(0);

  useEffect(() => setSelectedPhoto(0), [slug]);

  useEffect(() => {
    if (search.cart === "open") {
      setCartOpen(true);
      void navigate({ search: {}, replace: true });
    }
  }, [navigate, search.cart, setCartOpen]);

  useEffect(() => {
    if (search.cart === "added") {
      document.getElementById("order-details")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [search.cart, slug]);

  if (!product) throw notFound();

  const galleryPhotos = galleryPhotosForProduct(product);
  const currentPhoto = galleryPhotos[selectedPhoto] ?? galleryPhotos[0] ?? 1;
  const related = products.filter((item) => getCollectionId(item) === getCollectionId(product) && item.slug !== product.slug).slice(0, 4);

  function dismissCartAdded() {
    void navigate({ search: {}, replace: true });
  }

  function movePhoto(direction: number) {
    setSelectedPhoto((current) => (current + direction + galleryPhotos.length) % galleryPhotos.length);
  }

  return (
    <>
      <div className="page-shell py-5 text-xs text-muted-foreground">
        <Link to="/shop" className="inline-flex items-center gap-2 hover:text-foreground"><ArrowLeft className="size-3.5" /> Back to collection</Link>
      </div>
      <section className="page-shell grid gap-10 pb-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div className="grid gap-3 sm:grid-cols-[5.5rem_1fr]">
          <div className="fine-scrollbar order-2 flex gap-3 overflow-x-auto sm:order-1 sm:max-h-[42rem] sm:flex-col sm:overflow-y-auto">
            {galleryPhotos.map((photo, index) => (
              <Button variant="ghost" key={`${photo}-${index}`} type="button" onClick={() => setSelectedPhoto(index)} aria-label={`View photo ${index + 1} of ${product.name}`} aria-pressed={selectedPhoto === index} className={`h-auto w-20 shrink-0 overflow-hidden rounded-none border-2 p-0 transition-colors sm:w-full ${selectedPhoto === index ? "border-accent" : "border-transparent opacity-65 hover:opacity-100"}`}>
                <CatalogueProductImage photo={photo} alt="" className="aspect-[3/4] bg-background" loading="lazy" />
              </Button>
            ))}
          </div>
          <div className="relative order-1 w-full min-w-0 sm:order-2">
            <div className="aspect-[3/4] w-full overflow-hidden bg-background">
              <CatalogueProductImage
                photo={currentPhoto}
                alt={`${product.name}, view ${selectedPhoto + 1}`}
                className="bg-background"
                loading="eager"
              />
            </div>
            {galleryPhotos.length > 1 ? (
              <div
                className="flex items-center justify-between border-b border-border bg-background py-3"
                aria-live="polite"
              >
                <Button
                  type="button"
                  onClick={() => movePhoto(-1)}
                  aria-label="Previous product photo"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                >
                  <ChevronLeft className="size-5" />
                </Button>
                <span className="bg-primary px-3 py-2 text-[0.65rem] text-primary-foreground">
                  {selectedPhoto + 1} / {galleryPhotos.length}
                </span>
                <Button
                  type="button"
                  onClick={() => movePhoto(1)}
                  aria-label="Next product photo"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                >
                  <ChevronRight className="size-5" />
                </Button>
              </div>
            ) : null}
          </div>
        </div>

        <div className="min-w-0 lg:py-5">
          {search.cart === "added" ? <CartAddedBanner onDismiss={dismissCartAdded} /> : null}
          <p className="eyebrow text-muted-foreground">{product.category} collection · {product.code}</p>
          <h1 className="display-title mt-4 text-4xl sm:text-5xl">{product.name}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{product.code} · {product.color}</p>
          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <p className="font-serif text-2xl">{formatProductPrice(product.price)}</p>
            {product.isNew ? <span className="text-xs uppercase tracking-widest text-accent">New arrival</span> : null}
          </div>
          <StockBadge />
          <p className="mt-2 text-xs text-muted-foreground">Confirm final price on WhatsApp before ordering.</p>

          <ProductOrderOptions key={product.slug} product={product} />

          <div className="my-7 h-px bg-border" />
          <p className="text-sm leading-8 text-muted-foreground">{product.description}</p>

          <dl className="mt-7 grid grid-cols-2 gap-5 border-y border-border py-5 text-xs leading-6">
            {getProductDetails(product).map((detail) => <div key={detail.label}><dt className="text-muted-foreground">{detail.label}</dt><dd className="mt-1 font-medium">{detail.value}</dd></div>)}
          </dl>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {[
              { title: "Product description & styling", text: `${product.description} ${product.category === "stitched" ? "Pair with understated accessories for a balanced look; request garment measurements before choosing a size." : "Choose your preferred neckline, sleeves and fit with your tailor; confirm fabric lengths and included pieces before planning the stitching."} Accessories shown in photographs are not confirmed as included. Actual colours may vary with lighting and screen settings.` },
              { title: "Delivery & payment", text: "Share your delivery postcode to receive availability, shipping charges and an estimated delivery date. The final price, payment method and dispatch timing will be agreed with ARSH on WhatsApp before your order is confirmed." },
              { title: "Returns & exchanges", text: "Please ask ARSH to confirm return and exchange eligibility, time limits and any applicable charges before placing an order. No return or exchange policy is assumed for this preview catalogue." },
              { title: "Care & measurements", text: "Confirm the fabric composition and care instructions with ARSH. Follow the garment’s care label; ask about colour care, washing or dry cleaning before the first wash. For stitched styles, request bust, waist, hip and length measurements." },
            ].map((item) => <details key={item.title} className="py-4" open={item.title === "Product description & styling"}><summary className="cursor-pointer text-sm font-medium">{item.title}</summary><p className="mt-3 text-xs leading-7 text-muted-foreground">{item.text}</p></details>)}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="page-shell py-20">
          <p className="eyebrow text-muted-foreground">Continue exploring</p>
          <h2 className="display-title mt-3 text-4xl">You may also like</h2>
          <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {related.map((item) => <ProductCard key={item.slug} product={item} hideColor />)}
          </div>
        </div>
      </section>
    </>
  );
}
