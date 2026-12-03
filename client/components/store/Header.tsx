import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Instagram, Mail, Menu, Phone, Search, ShoppingBag, X } from "lucide-react";

import { BrandLogo } from "@/components/store/BrandLogo";
import { useShoppingStore } from "@/hooks/use-shopping-store";
import { CONTACT_EMAIL, CONTACT_PHONE, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/enquiry";
import { collections } from "@/data/products";
import { Button } from "@/components/ui/button";

const navClass = "py-2 text-[0.7rem] font-medium uppercase tracking-[0.11em] transition-colors hover:text-gold";
const activeNavClass = "text-foreground underline underline-offset-8";

export function StoreHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { cartCount, wishlistCount, setCartOpen } = useShoppingStore();

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    void navigate({ to: "/shop", search: q ? { q } : {} });
    setSearchOpen(false);
    setMenuOpen(false);
  }

  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <div className="page-shell flex min-h-8 items-center justify-between gap-4 py-1.5 text-[0.65rem]">
          <div className="flex items-center gap-4">
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="inline-flex items-center gap-2 hover:underline"><Phone className="size-3" />{CONTACT_PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hidden items-center gap-2 hover:underline md:inline-flex"><Mail className="size-3" />{CONTACT_EMAIL}</a>
          </div>
          <p className="hidden sm:block">New season arrivals are here!</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="ARSH by Bushraa Sharif on Instagram" className="hidden items-center gap-2 hover:underline xl:inline-flex"><Instagram className="size-3" />Instagram</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-card text-card-foreground">
        <div className="page-shell flex h-20 items-center justify-between gap-5">
          <Link to="/" aria-label="ARSH by Bushraa Sharif home" className="inline-flex shrink-0 items-center border-0 bg-transparent p-0">
            <BrandLogo variant="light" />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
            <Link to="/" className={navClass} activeProps={{ className: activeNavClass }}>Home</Link>
            <Link to="/shop" className={navClass} activeProps={{ className: activeNavClass }}>All categories</Link>
            {collections.map((collection) => <Link key={collection.id} to="/shop" search={{ collection: collection.id }} className={navClass} activeProps={{ className: activeNavClass }}>{collection.name}</Link>)}
            <Link to="/lookbook" className={navClass} activeProps={{ className: activeNavClass }}>Model catalogue</Link>
            <Link to="/catalogue" className={navClass} activeProps={{ className: activeNavClass }}>Catalogue</Link>
            <Link to="/about" className={navClass} activeProps={{ className: activeNavClass }}>Our story</Link>
            <Link to="/contact" className={navClass} activeProps={{ className: activeNavClass }}>Contact</Link>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="ghost"
              type="button"
              aria-label="Search products"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((open) => !open)}
              className="grid size-11 rounded-none place-items-center transition-colors hover:text-gold"
            >
              {searchOpen ? <X className="size-5" /> : <Search className="size-5" />}
            </Button>
            <Button variant="ghost" asChild className="relative grid size-11 rounded-none place-items-center transition-colors hover:text-gold">
              <Link to="/wishlist" aria-label={`Wishlist with ${wishlistCount} saved items`}>
                <Heart className="size-5" />
                {wishlistCount > 0 ? (
                  <span className="absolute right-0 top-0 grid size-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-gold-foreground">
                    {wishlistCount}
                  </span>
                ) : null}
              </Link>
            </Button>
            <Button variant="ghost"
              type="button"
              aria-label={`Open cart with ${cartCount} items`}
              onClick={() => setCartOpen(true)}
              className="relative grid size-11 rounded-none place-items-center transition-colors hover:text-gold"
            >
              <ShoppingBag className="size-5" />
              {cartCount > 0 ? (
                <span className="absolute right-0 top-0 grid size-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-gold-foreground">
                  {cartCount}
                </span>
              ) : null}
            </Button>
            <Button variant="ghost"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-11 rounded-none place-items-center lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>

        {searchOpen ? (
          <div className="absolute inset-x-0 top-full border-y border-border bg-card p-4 text-card-foreground shadow-lift">
            <form onSubmit={submitSearch} className="page-shell flex flex-col gap-3 sm:flex-row">
              <label htmlFor="site-search" className="sr-only">What are you looking for?</label>
              <input
                id="site-search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by outfit, colour or product code"
                className="min-h-12 flex-1 border border-input bg-background px-4 text-sm outline-none placeholder:text-muted-foreground focus:border-accent"
              />
              <Button variant="ghost" type="submit" className="button-gold">Search collection</Button>
            </form>
          </div>
        ) : null}

        {menuOpen ? (
          <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-t border-primary-foreground/15 bg-card text-card-foreground px-6 py-5 shadow-lift lg:hidden">
            <div className="mx-auto flex max-w-lg flex-col divide-y divide-border">
              <Link to="/" onClick={() => setMenuOpen(false)} className="py-4 text-xs uppercase tracking-widest">Home</Link>
              <Link to="/shop" onClick={() => setMenuOpen(false)} className="py-4 text-xs uppercase tracking-widest">All categories</Link>
              {collections.map((collection) => <Link key={collection.id} to="/shop" search={{ collection: collection.id }} onClick={() => setMenuOpen(false)} className="py-4 text-xs uppercase">{collection.name}</Link>)}
              <Link to="/lookbook" onClick={() => setMenuOpen(false)} className="py-4 text-xs uppercase tracking-widest">Model catalogue</Link>
              <Link to="/catalogue" onClick={() => setMenuOpen(false)} className="py-4 text-xs uppercase tracking-widest">Catalogue</Link>
              <Link to="/about" onClick={() => setMenuOpen(false)} className="py-4 text-xs uppercase tracking-widest">Our story</Link>
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="py-4 text-xs uppercase tracking-widest">Contact</Link>
              <Link to="/cart" onClick={() => setMenuOpen(false)} className="py-4 text-xs uppercase tracking-widest">Cart</Link>
              <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="py-4 text-xs uppercase tracking-widest">Wishlist</Link>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
