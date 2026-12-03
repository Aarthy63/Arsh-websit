import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Briefcase, GraduationCap, Home, Instagram, Mail, Menu, User, X } from "lucide-react";
import { useState } from "react";

import {
  PORTFOLIO_EMAIL,
  PORTFOLIO_INSTAGRAM_HANDLE,
  PORTFOLIO_INSTAGRAM_URL,
  PORTFOLIO_NAME,
} from "@/lib/portfolio-contact";

const navItems = [
  { to: "/portfolio", label: "Home", icon: Home },
  { to: "/portfolio/about", label: "About", icon: User },
  { to: "/portfolio/projects", label: "Projects", icon: Briefcase },
  { to: "/portfolio/school-management", label: "School Management", icon: GraduationCap },
  { to: "/portfolio/contact", label: "Contact", icon: Mail },
] as const;

export function PortfolioShell() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/portfolio" className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground font-serif text-lg">
              y
            </span>
            <span className="font-serif text-xl tracking-wide">{PORTFOLIO_NAME}</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3 py-2 text-xs uppercase tracking-widest transition ${
                    active ? "text-accent" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full border border-border md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
        {open ? (
          <nav className="border-t border-border bg-background px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-2 py-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  <item.icon className="size-4" /> {item.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main className="min-h-[60vh]">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <p className="eyebrow text-muted-foreground">Portfolio</p>
            <h3 className="mt-2 font-serif text-2xl">{PORTFOLIO_NAME}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              React UI portfolio showcase. Contact for collaboration and enquiries.
            </p>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Navigate</p>
            <ul className="mt-3 space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-muted-foreground hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Contact</p>
            <div className="mt-3 flex flex-col gap-3 text-sm">
              <a
                href={PORTFOLIO_INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-foreground hover:text-accent"
              >
                <Instagram className="size-4" /> {PORTFOLIO_INSTAGRAM_HANDLE}
              </a>
              <a
                href={`mailto:${PORTFOLIO_EMAIL}`}
                className="inline-flex items-center gap-2 text-foreground hover:text-accent"
              >
                <Mail className="size-4" /> {PORTFOLIO_EMAIL}
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {PORTFOLIO_NAME}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
