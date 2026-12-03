import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, Truck, X } from "lucide-react";

import { BrandLogo } from "@/components/store/BrandLogo";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { collections } from "@/data/products";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", to: "/" as const },
  { label: "All categories", to: "/shop" as const, search: {} as const },
  ...collections.map((c) => ({ label: c.name, to: "/shop" as const, search: { collection: c.id } as const })),
  { label: "Our story", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export function StoreHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { cartCount, wishlistCount, setCartOpen } = useShoppingStore();

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    void navigate({ to: "/shop", search: q ? { q } : {} });
    setMenuOpen(false);
  }

  return (
    <>
      <div className="bg-plum text-primary-foreground">
        <div className="page-shell flex min-h-9 flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2 text-[0.65rem] sm:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="size-3" /> Delivery quoted on WhatsApp
            </span>
            <span className="hidden sm:inline">Easy enquiries</span>
            <span className="hidden md:inline">No online payment — order on WhatsApp</span>
          </div>
          <p className="hidden font-medium sm:block">New season arrivals</p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-card text-card-foreground shadow-sm">
        <div className="page-shell flex flex-wrap items-center gap-4 py-4 lg:py-5">
          <Link to="/" aria-label="ARSH by Bushraa Sharif home" className="inline-flex shrink-0 items-center border-0 bg-transparent p-0">
            <BrandLogo variant="light" showTagline />
          </Link>

          <form onSubmit={submitSearch} className="order-3 flex min-w-0 flex-1 items-stretch gap-0 rounded-full border border-input bg-background lg:order-none lg:max-w-xl">
            <label htmlFor="header-search" className="sr-only">
              Search products
            </label>
            <input
              id="header-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by outfit, colour or product code"
              className="min-h-11 min-w-0 flex-1 rounded-l-full bg-transparent px-4 text-sm outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" className="min-h-11 shrink-0 rounded-r-full rounded-l-none bg-plum px-5 hover:bg-plum/90">
              <Search className="size-4" />
              <span className="sr-only">Search</span>
            </Button>
          </form>

          <div className="ml-auto flex items-center gap-1">
            <Button variant="ghost" asChild className="relative grid size-11 place-items-center rounded-full">
              <Link to="/wishlist" aria-label={`Wishlist with ${wishlistCount} saved items`}>
                <Heart className="size-5" />
                {wishlistCount > 0 ? (
                  <span className="absolute right-0 top-0 grid size-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[0.6rem] font-semibold text-accent-foreground">
                    {wishlistCount}
                  </span>
                ) : null}
              </Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              aria-label={`Open cart with ${cartCount} items`}
              onClick={() => setCartOpen(true)}
              className="relative grid size-11 place-items-center rounded-full"
            >
              <ShoppingBag className="size-5" />
              {cartCount > 0 ? (
                <span className="absolute right-0 top-0 grid size-5 min-w-5 place-items-center rounded-full bg-destructive px-1 text-[0.6rem] font-semibold text-destructive-foreground">
                  {cartCount}
                </span>
              ) : null}
            </Button>
            <Button
              type="button"
              variant="ghost"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-11 place-items-center rounded-full lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>

        <nav
          aria-label="Main navigation"
          className="hidden border-t border-primary-foreground/10 bg-plum lg:block"
        >
          <div className="page-shell flex flex-wrap items-center gap-2 py-2.5">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                {...("search" in item && item.search ? { search: item.search } : {})}
                className="rounded-full px-4 py-2 text-[0.7rem] font-medium uppercase tracking-wide text-primary-foreground/90 transition hover:bg-primary-foreground/10 [&.active]:bg-card [&.active]:text-primary"
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "active" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {menuOpen ? (
          <nav aria-label="Mobile navigation" className="border-t border-border bg-card px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  {...("search" in item && item.search ? { search: item.search } : {})}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}