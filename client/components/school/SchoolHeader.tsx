import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { GraduationCap, Menu, X, Phone, Mail, Instagram } from "lucide-react";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
] as const;

export function SchoolHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <div className="page-shell flex min-h-9 items-center justify-between gap-4 py-1.5 text-[0.68rem]">
          <div className="flex items-center gap-4">
            <a href="tel:+91XXXXXXXXXX" className="inline-flex items-center gap-2 hover:underline">
              <Phone className="size-3" /> +91 XXXXX XXXXX
            </a>
            <a href="mailto:yourlillone@gmail.com" className="hidden items-center gap-2 hover:underline md:inline-flex">
              <Mail className="size-3" /> yourlillone@gmail.com
            </a>
          </div>
          <a
            href="https://www.instagram.com/yourlillone/"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 hover:underline xl:inline-flex"
          >
            <Instagram className="size-3" /> @yourlillone
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="page-shell flex h-20 items-center justify-between gap-5">
          <Link to="/" aria-label="Your Little One home" className="inline-flex shrink-0 items-center gap-2">
            <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-soft">
              <GraduationCap className="size-6" />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-xl text-foreground">Your Little One</span>
              <span className="block text-[0.65rem] uppercase tracking-widest text-muted-foreground">Premium Preschool</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="py-2 text-[0.72rem] font-medium uppercase tracking-[0.12em] transition-colors hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden rounded-full bg-primary px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-widest text-primary-foreground shadow-soft transition hover:bg-primary/90 lg:inline-flex"
            >
              Apply for Admission
            </Link>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-xl border border-border lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav aria-label="Mobile navigation" className="border-t border-border bg-card px-6 py-5 lg:hidden">
            <div className="page-shell flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium uppercase tracking-widest hover:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-full bg-primary px-5 py-3 text-center text-[0.7rem] font-semibold uppercase tracking-widest text-primary-foreground"
              >
                Apply for Admission
              </Link>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}