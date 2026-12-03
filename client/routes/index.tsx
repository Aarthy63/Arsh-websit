import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, MessageCircle, PackageCheck, Sparkles } from "lucide-react";

import { HeroSlider } from "@/components/store/HeroSlider";
import { ProductCard } from "@/components/store/ProductCard";
import { getBestSellers, getFeaturedProducts, getNewArrivals } from "@/data/catalogue-helpers";
import { customerReviews } from "@/data/customer-reviews";
import { getCollectionId, modelCategories, productPhoto, shopCategories, type CollectionId } from "@/data/products";
import { useCatalogue } from "@/hooks/use-catalogue";
import { loadAdminCatalogueState } from "@/admin";
import { Star } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARSH by Bushraa Sharif | Elegant Ethnic Wear" },
      { name: "description", content: "Discover ARSH by Bushraa Sharif's stitched and unstitched ethnic wear. Browse real product photos and enquire directly on WhatsApp." },
      { property: "og:title", content: "ARSH by Bushraa Sharif | Elegant Ethnic Wear" },
      { property: "og:description", content: "Explore the latest stitched and unstitched collection from ARSH by Bushraa Sharif." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});


function HomePage() {
  const { products } = useCatalogue();
  const featuredSlugs = typeof window !== "undefined" ? loadAdminCatalogueState().featuredSlugs : [];
  const featured = getFeaturedProducts(products, featuredSlugs, 4);
  const newArrivals = getNewArrivals(products, 4);
  const bestSellers = getBestSellers(products, 4);
  const stitched = products.filter((product) => getCollectionId(product) === "stitched-lawn").slice(0, 4);
  const formals = products.filter((product) => getCollectionId(product) === "stitched-formals").slice(0, 4);
  const unstitched = products.filter((product) => product.category === "unstitched").slice(0, 4);

  return (
    <>
      <HeroSlider />

      <CategoryShowcase
        eyebrow="Find your ARSH look"
        title="Shop by categories"
        description="Explore the finest in stitched and unstitched fashion. From ready-to-wear elegance to fabric for a custom creation, begin with the category that suits your style."
        variant="primary"
        tiles={shopCategories.map((tile) => ({
          key: tile.id,
          photo: tile.photo,
          tagline: tile.tagline,
          name: tile.name,
          to: "/shop",
          search: tile.search,
        }))}
      />

      <CategoryShowcase
        eyebrow="Model catalogue"
        title="Browse by model categories"
        description="Every uploaded photograph grouped by collection. Open a model category to see each style in the catalogue, then shop or enquire."
        variant="light"
        tiles={modelCategories.map((tile) => ({
          key: tile.id,
          photo: tile.photo,
          imageSrc: tile.imageSrc,
          tagline: tile.tagline,
          name: tile.name,
          to: tile.to,
          hash: tile.hash,
        }))}
        tileStyle="model"
        footerLink={{ label: "View full lookbook", to: "/lookbook" }}
      />

      <section className="border-b border-border bg-gradient-to-r from-primary via-primary/95 to-primary text-primary-foreground">
        <div className="page-shell flex flex-col items-center justify-between gap-6 py-10 sm:flex-row sm:py-12">
          <div>
            <p className="eyebrow text-gold">Limited preview offer</p>
            <h2 className="display-title mt-2 text-3xl sm:text-4xl">Festive edits · sample 10% with ARSH10</h2>
            <p className="mt-3 max-w-xl text-sm text-primary-foreground/75">Try the full checkout and payment UI flow — coupons, delivery estimate and Razorpay-style payment screen.</p>
          </div>
          <Link to="/shop" search={{ q: "new" }} className="button-gold shrink-0">
            Shop new arrivals
          </Link>
        </div>
      </section>

      {featured.length ? (
        <section className="page-shell py-12 sm:py-16">
          <SectionHeading eyebrow="Editor's pick" title="Featured products" link={{ collection: "stitched-lawn" }} />
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {featured.map((product, index) => (
              <ProductCard key={product.slug} product={product} priority={index < 2} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="page-shell py-12 sm:py-16">
        <SectionHeading eyebrow="Just in" title="New arrivals" link={{ collection: "stitched-formals" }} />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40 py-12 sm:py-16">
        <div className="page-shell">
          <SectionHeading eyebrow="Most loved" title="Best-selling styles" link={{ collection: "unstitched-lawn" }} />
        </div>
        <div className="page-shell mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="page-shell py-12 sm:py-16">
        <SectionHeading eyebrow="Curated for you" title="Stitched lawn" link={{ collection: "stitched-lawn" }} />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {stitched.map((product, index) => <ProductCard key={product.slug} product={product} priority={index < 2} />)}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/55">
        <div className="page-shell grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <Service icon={<Sparkles />} title="Considered selection" text="Elegant colours, prints and details chosen for every kind of occasion." />
          <Service icon={<BadgeCheck />} title="Real product views" text="Browse the uploaded photographs and ask for any extra detail you need." />
          <Service icon={<MessageCircle />} title="Personal assistance" text="Talk to us directly about prices, sizing, availability and delivery." />
          <Service icon={<PackageCheck />} title="Simple ordering" text="Shortlist your favourites and send one convenient WhatsApp enquiry." />
        </div>
      </section>

      <section className="page-shell py-12 sm:py-16">
        <SectionHeading eyebrow="For special moments" title="Stitched formals" link={{ collection: "stitched-formals" }} />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {formals.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>

      <section className="page-shell py-12 sm:py-16">
        <SectionHeading eyebrow="Freedom to make it yours" title="Unstitched lawn" link={{ collection: "unstitched-lawn" }} />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {unstitched.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>

      <section className="page-shell py-20 text-center sm:py-28">
        <p className="eyebrow text-muted-foreground">ARSH by Bushraa Sharif</p>
        <h2 className="display-title mx-auto mt-4 max-w-4xl text-4xl sm:text-5xl">Elegant ethnic wear, chosen with a personal touch</h2>
        <div className="mx-auto mt-6 h-px w-20 bg-gold" />
        <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-muted-foreground sm:text-base">
          Explore a thoughtfully presented range of stitched silhouettes and unstitched fabric selections. Every product page brings together the available photographs so you can look closely before you choose. When something catches your eye, we are only a message away for prices, sizing, availability and delivery details.
        </p>
        <Link to="/about" className="button-outline mt-8">Discover our approach <ArrowRight className="size-4" /></Link>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <p className="eyebrow text-center text-muted-foreground">Customer reviews</p>
        <h2 className="display-title mt-3 text-center text-3xl sm:text-4xl">Trusted by shoppers across India</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {customerReviews.map((review) => (
            <blockquote key={review.name} className="border border-border bg-card p-6">
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star key={index} className="size-3.5 fill-gold" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">“{review.quote}”</p>
              <footer className="mt-4 text-xs font-medium">
                {review.name} · {review.location}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <NewsletterSection />

      <section className="border-t border-border bg-card">
        <div className="page-shell grid gap-10 py-16 md:grid-cols-3 md:divide-x md:divide-border">
          <ShoppingStep number="01" title="Choose your favourites" text="Browse the catalogue, save styles to your wishlist, and add outfits to cart with your size and delivery notes." />
          <ShoppingStep number="02" title="Checkout preview" text="Apply coupons, enter delivery details and walk through the payment UI—or skip to WhatsApp enquiry." />
          <ShoppingStep number="03" title="Confirm the details" text="We will help you with current prices, available options and the next steps for your order." />
        </div>
      </section>
    </>
  );
}

function NewsletterSection() {
  return (
    <section className="border-y border-border bg-primary py-16 text-primary-foreground sm:py-20">
      <div className="page-shell mx-auto max-w-xl text-center">
        <p className="eyebrow text-gold">Newsletter</p>
        <h2 className="display-title mt-3 text-3xl sm:text-4xl">New drops & styling notes</h2>
        <p className="mt-4 text-sm text-primary-foreground/70">Join for collection previews. This form is UI-only until email is connected.</p>
        <form
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="you@example.com"
            className="min-h-12 flex-1 border border-primary-foreground/25 bg-primary-foreground/10 px-4 text-sm text-primary-foreground placeholder:text-primary-foreground/50 outline-none focus:border-gold"
          />
          <button type="submit" className="button-gold min-h-12 px-8">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

type CategoryTile = {
  key: string;
  photo?: number;
  imageSrc?: string;
  tagline: string;
  name: string;
  to: "/shop" | "/catalogue" | "/lookbook";
  search?: { collection?: CollectionId; q?: string; priceMax?: number };
  hash?: string;
};

function CategoryShowcase({
  eyebrow,
  title,
  description,
  variant,
  tiles,
  tileStyle = "shop",
  footerLink,
}: {
  eyebrow: string;
  title: string;
  description: string;
  variant: "primary" | "light";
  tiles: CategoryTile[];
  tileStyle?: "shop" | "model";
  footerLink?: { label: string; to: "/lookbook" };
}) {
  const primary = variant === "primary";
  return (
    <section className={primary ? "bg-primary py-16 text-primary-foreground sm:py-20" : "border-y border-border bg-secondary/45 py-16 sm:py-20"}>
      <div className="page-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className={`eyebrow ${primary ? "text-gold" : "text-muted-foreground"}`}>{eyebrow}</p>
          <h2 className="display-title mt-3 text-4xl sm:text-5xl">{title}</h2>
          <p className={`mt-4 text-sm leading-7 ${primary ? "text-primary-foreground/65" : "text-muted-foreground"}`}>{description}</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((tile) => {
            const src = tile.imageSrc ?? productPhoto(tile.photo ?? 1);
            const isUploadedModel = Boolean(tile.imageSrc);
            const cta =
              tile.to === "/shop" ? "Shop now" : tile.to === "/lookbook" ? (isUploadedModel ? "Open lookbook" : "View models") : "View models";
            return (
              <Link
                key={tile.key}
                to={tile.to}
                {...(tile.search ? { search: tile.search } : {})}
                {...(tile.hash ? { hash: tile.hash } : {})}
                className={`group relative min-h-[20rem] overflow-hidden ${tileStyle === "model" ? "bg-primary" : ""}`}
                aria-label={`${tile.name} — ${tile.tagline}`}
              >
                <img
                  src={src}
                  alt={tile.name}
                  loading="lazy"
                  className={`absolute inset-0 size-full transition duration-700 group-hover:scale-[1.03] ${
                    isUploadedModel ? "object-cover object-center" : "object-cover object-top"
                  }`}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${
                    isUploadedModel
                      ? "from-primary via-primary/25 to-transparent"
                      : primary
                        ? "from-primary via-primary/15"
                        : "from-primary/90 via-primary/20"
                  } to-transparent`}
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
                  <p className={`text-xs ${isUploadedModel ? "text-primary-foreground/80" : "text-primary-foreground/65"}`}>{tile.tagline}</p>
                  <h3 className="mt-2 font-serif text-2xl uppercase tracking-wide">{tile.name}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 border-b border-gold pb-1 text-[0.65rem] uppercase tracking-widest text-gold">
                    {cta} <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        {footerLink ? (
          <div className="mt-10 text-center">
            <Link to={footerLink.to} className="button-outline">
              {footerLink.label} <ArrowRight className="inline size-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, link }: { eyebrow: string; title: string; link: { collection: CollectionId } }) {
  return (
    <div className="flex items-end justify-between gap-5">
      <div>
        <p className="eyebrow text-muted-foreground">{eyebrow}</p>
        <h2 className="display-title mt-3 text-3xl sm:text-4xl">{title}</h2>
      </div>
      <Link to="/shop" search={link} className="hidden shrink-0 items-center gap-2 border-b border-foreground pb-2 text-[0.65rem] font-medium uppercase tracking-widest sm:inline-flex">View all <ArrowRight className="size-4" /></Link>
    </div>
  );
}

function Service({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <div className="grid size-11 shrink-0 place-items-center rounded-full border border-accent text-accent-foreground [&_svg]:size-5">{icon}</div>
      <div><h3 className="font-serif text-lg">{title}</h3><p className="mt-1 text-xs leading-6 text-muted-foreground">{text}</p></div>
    </div>
  );
}

function ShoppingStep({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <div className="md:px-10 first:md:pl-0 last:md:pr-0">
      <span className="font-serif text-4xl text-accent">{number}</span>
      <h3 className="mt-3 font-serif text-2xl">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
    </div>
  );
}
