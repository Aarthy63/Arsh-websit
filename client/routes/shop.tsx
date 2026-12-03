import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { CartAddedBanner } from "@/components/store/CartAddedBanner";
import { ProductCard } from "@/components/store/ProductCard";
import { getCatalogueColors, getPriceBounds, matchesPriceRange } from "@/data/catalogue-helpers";
import { collections, getCollectionId, type CollectionId, type ProductCategory } from "@/data/products";
import { useCatalogue } from "@/hooks/use-catalogue";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { parseCartSearch, parseCartView } from "@/lib/cart-search";

import { Button } from "@/components/ui/button";

type SortOrder = "featured" | "name" | "code" | "price-low" | "price-high" | "popularity";
type CategoryFilter = ProductCategory | "all";
const PAGE_SIZE = 12;

type ShopSearch = {
  q?: string;
  category?: ProductCategory;
  collection?: CollectionId;
  cart?: "open" | "added";
  view?: "cart";
  color?: string;
  priceMin?: number;
  priceMax?: number;
  brand?: string;
};

export const Route = createFileRoute("/shop")({
  validateSearch: (search): ShopSearch => {
    const query = search["q"];
    const category = search["category"];
    const collection = search["collection"];
    const cart = parseCartSearch(search["cart"]);
    const view = parseCartView(search["view"]);
    const color = search["color"];
    const priceMin = Number(search["priceMin"]);
    const priceMax = Number(search["priceMax"]);
    const brand = search["brand"];
    return {
      ...(collection === "stitched-lawn" || collection === "stitched-formals" || collection === "unstitched-lawn" ? { collection } : {}),
      ...(typeof query === "string" && query ? { q: query } : {}),
      ...(category === "stitched" || category === "unstitched" ? { category } : {}),
      ...(cart ? { cart } : {}),
      ...(view ? { view } : {}),
      ...(typeof color === "string" && color ? { color } : {}),
      ...(Number.isFinite(priceMin) && priceMin > 0 ? { priceMin } : {}),
      ...(Number.isFinite(priceMax) && priceMax > 0 ? { priceMax } : {}),
      ...(brand === "arsh" ? { brand: "arsh" } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Shop Stitched & Unstitched Suits | ARSH" },
      { name: "description", content: "Browse all ARSH by Bushraa Sharif stitched and unstitched ethnic wear. Search by colour, style or product code." },
      { property: "og:title", content: "Shop the ARSH Collection" },
      { property: "og:description", content: "Explore every stitched and unstitched style and enquire on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });
  const { products } = useCatalogue();
  const { cartSlugs, setCartOpen } = useShoppingStore();
  const [searchInput, setSearchInput] = useState(search.q ?? "");
  const [sort, setSort] = useState<SortOrder>("featured");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const priceBounds = getPriceBounds(products);
  const catalogueColors = getCatalogueColors(products);
  const [priceMinInput, setPriceMinInput] = useState(search.priceMin?.toString() ?? "");
  const [priceMaxInput, setPriceMaxInput] = useState(search.priceMax?.toString() ?? "");
  const category = search.category ?? "all";
  const activeCollection = collections.find((item) => item.id === search.collection);
  const q = (search.q ?? "").trim().toLowerCase();
  const cartOnly = search.view === "cart";

  useEffect(() => {
    if (search.cart === "open") {
      setCartOpen(true);
      void navigate({ search: (previous) => ({ ...previous, cart: undefined }), replace: true });
    }
  }, [navigate, search.cart, setCartOpen]);

  function dismissCartAdded() {
    void navigate({ search: (previous) => ({ ...previous, cart: undefined }), replace: true });
  }

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search.collection, search.color, search.priceMin, search.priceMax, search.brand, category, q, sort, cartOnly]);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (cartOnly && !cartSlugs.includes(product.slug)) return false;
      if (search.collection && getCollectionId(product) !== search.collection) return false;
      if (category !== "all" && product.category !== category) return false;
      if (search.color && product.color !== search.color) return false;
      if (search.brand === "arsh" && !product.code.startsWith("ARSH")) return false;
      if (!matchesPriceRange(product.price, search.priceMin, search.priceMax)) return false;
      if (!q) return true;
      if (q === "new") return Boolean(product.isNew);
      const searchable = `${product.name} ${product.code} ${product.color} ${product.category} ${product.occasion} ${product.description}`.toLowerCase();
      return searchable.includes(q);
    });
    return [...filtered].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "popularity") return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "code") return a.code.localeCompare(b.code);
      return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
    });
  }, [cartOnly, cartSlugs, category, q, sort, search.brand, search.collection, search.color, search.priceMax, search.priceMin]);

  const pagedProducts = visibleProducts.slice(0, visibleCount);

  function chooseCategory(value: CategoryFilter) {
    void navigate({
      search: (previous) => ({
        ...(previous.q ? { q: previous.q } : {}),
        ...(value === "all" ? {} : { category: value }),
      }),
    });
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = searchInput.trim();
    void navigate({
      search: (previous) => ({
        ...(previous.collection ? { collection: previous.collection } : {}),
        ...(previous.category ? { category: previous.category } : {}),
        ...(value ? { q: value } : {}),
      }),
    });
  }

  function clearFilters() {
    setSearchInput("");
    setPriceMinInput("");
    setPriceMaxInput("");
    void navigate({ search: {} });
  }

  function applyPriceFilter() {
    const min = priceMinInput.trim() ? Number(priceMinInput) : undefined;
    const max = priceMaxInput.trim() ? Number(priceMaxInput) : undefined;
    void navigate({
      search: (previous) => ({
        ...(previous.collection ? { collection: previous.collection } : {}),
        ...(previous.category ? { category: previous.category } : {}),
        ...(previous.q ? { q: previous.q } : {}),
        ...(previous.color ? { color: previous.color } : {}),
        ...(previous.brand ? { brand: previous.brand } : {}),
        ...(min != null && Number.isFinite(min) ? { priceMin: min } : {}),
        ...(max != null && Number.isFinite(max) ? { priceMax: max } : {}),
      }),
    });
  }

  function setColorFilter(color?: string) {
    void navigate({
      search: (previous) => {
        const { color: _color, ...rest } = previous;
        return color ? { ...rest, color } : rest;
      },
    });
  }

  function toggleBrandFilter() {
    void navigate({
      search: (previous) => ({
        ...previous,
        brand: previous.brand === "arsh" ? undefined : "arsh",
      }),
    });
  }

  function clearCartView() {
    void navigate({ search: (previous) => ({ ...previous, view: undefined, cart: undefined }) });
  }

  return (
    <>
      <section className="border-b border-border bg-secondary py-10 text-center sm:py-14">
        <p className="eyebrow text-gold">ARSH by Bushraa Sharif</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">
          {cartOnly ? "Your cart catalogue" : (activeCollection?.name ?? "Shop the collection")}
        </h1>
        <p className="mx-auto mt-4 max-w-xl px-5 text-sm leading-7 text-muted-foreground">
          {cartOnly
            ? "Styles you added to cart — update size and quantity on each product page or open the full cart."
            : (activeCollection?.subtitle ?? "Stitched lawn, occasion wear and unstitched fabric selections.")}
        </p>
      </section>

      <div className="page-shell py-10 sm:py-14">
        {search.cart === "added" ? <CartAddedBanner onDismiss={dismissCartAdded} /> : null}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-border bg-card px-4 py-3">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <ShoppingBag className="size-4" aria-hidden /> Cart: <strong className="text-foreground">{cartSlugs.length}</strong> items
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant={cartOnly ? "default" : "outline"} className="rounded-none text-[0.65rem] uppercase tracking-wider">
              <Link to="/shop" search={(previous) => ({ ...previous, view: "cart", cart: undefined })}>Show cart styles</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-none text-[0.65rem] uppercase tracking-wider">
              <Link to="/shop" search={(previous) => { const { view: _view, cart: _cart, ...rest } = previous; return rest; }}>Show full catalogue</Link>
            </Button>
            <Button type="button" variant="outline" className="rounded-none text-[0.65rem] uppercase tracking-wider" onClick={() => setCartOpen(true)}>
              Open cart drawer
            </Button>
          </div>
        </div>

        <aside className="mb-8 grid gap-6 border border-border bg-card p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-widest text-muted-foreground">Brand</p>
            <Button type="button" variant={search.brand === "arsh" ? "default" : "outline"} className="mt-2 w-full rounded-none text-xs" onClick={toggleBrandFilter}>
              ARSH by Bushraa Sharif
            </Button>
          </div>
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-widest text-muted-foreground">Colour</p>
            <select
              value={search.color ?? ""}
              onChange={(event) => setColorFilter(event.target.value || undefined)}
              className="mt-2 min-h-11 w-full border border-input bg-background px-3 text-xs"
            >
              <option value="">All colours</option>
              {catalogueColors.map((color) => (
                <option key={color} value={color}>
                  {color}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <p className="text-[0.65rem] font-medium uppercase tracking-widest text-muted-foreground">
              Price range ({priceBounds.min} – {priceBounds.max} preview)
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <input
                value={priceMinInput}
                onChange={(event) => setPriceMinInput(event.target.value)}
                placeholder="Min"
                inputMode="numeric"
                className="min-h-11 w-24 border border-input px-3 text-xs"
              />
              <input
                value={priceMaxInput}
                onChange={(event) => setPriceMaxInput(event.target.value)}
                placeholder="Max"
                inputMode="numeric"
                className="min-h-11 w-24 border border-input px-3 text-xs"
              />
              <Button type="button" variant="outline" className="rounded-none text-xs" onClick={applyPriceFilter}>
                Apply
              </Button>
            </div>
          </div>
        </aside>

        <div className="flex flex-col gap-5 border-b border-border pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" aria-label="Filter by collection">
            <Button variant={!search.collection && category === "all" ? "default" : "outline"} className="rounded-none" onClick={() => chooseCategory("all")}>All collections</Button>
            {collections.map((item) => <Button key={item.id} variant={search.collection === item.id ? "default" : "outline"} className="rounded-none" aria-pressed={search.collection === item.id} onClick={() => { void navigate({ search: { ...(search.q ? { q: search.q } : {}), collection: item.id } }); }}>{item.name}</Button>)}

          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <form onSubmit={submitSearch} className="flex min-w-0 sm:w-72">
              <label htmlFor="collection-search" className="sr-only">Search this collection</label>
              <input id="collection-search" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Colour, style or code" className="min-w-0 flex-1 border border-r-0 border-input bg-card px-3 text-xs outline-none placeholder:text-muted-foreground focus:border-accent" />
              <Button type="submit" aria-label="Search collection" className="grid size-11 shrink-0 place-items-center bg-primary text-primary-foreground"><Search className="size-4" /></Button>
            </form>
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <SlidersHorizontal className="size-4" />
              <span className="sr-only">Sort products</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as SortOrder)} className="min-h-11 border border-input bg-card px-3 text-xs text-foreground outline-none">
                <option value="featured">Featured first</option>
                <option value="popularity">Popularity</option>
                <option value="price-low">Price: Low to high</option>
                <option value="price-high">Price: High to low</option>
                <option value="name">Name: A to Z</option>
                <option value="code">Product code</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground" aria-live="polite">Showing <strong className="font-medium text-foreground">{visibleProducts.length}</strong> of {products.length} styles{search.q ? <> for “{search.q}”</> : null}</p>
          {search.q || search.category || search.collection || search.color || search.priceMin || search.priceMax || search.brand ? (
            <Button type="button" onClick={clearFilters} className="inline-flex items-center gap-1.5 text-[0.65rem] uppercase tracking-wider text-muted-foreground hover:text-foreground">
              <X className="size-3.5" /> Clear filters
            </Button>
          ) : null}
        </div>

        {visibleProducts.length ? (
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
            {pagedProducts.map((product) => (
              <ProductCard key={product.slug} product={product} cartSearchFrom="/shop" showcase />
            ))}
          </div>
        ) : null}
        {visibleProducts.length > visibleCount ? (
          <div className="mt-12 text-center">
            <Button type="button" className="button-outline" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
              Load more styles
            </Button>
            <p className="mt-2 text-xs text-muted-foreground">
              Showing {pagedProducts.length} of {visibleProducts.length}
            </p>
          </div>
        ) : null}
        {visibleProducts.length === 0 ? (
          <div className="py-24 text-center">
            <h2 className="font-serif text-3xl">{cartOnly ? "Nothing in your cart yet" : "No styles found"}</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {cartOnly ? "Add styles from the catalogue — each card has Add to cart." : "Try another colour, product name or collection."}
            </p>
            <Button type="button" onClick={cartOnly ? clearCartView : clearFilters} className="button-gold mt-6">
              {cartOnly ? "Browse full catalogue" : "View all styles"}
            </Button>
          </div>
        ) : null}
      </div>
    </>
  );
}
