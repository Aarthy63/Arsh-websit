import { Link } from "@tanstack/react-router";
import { EyeOff, FolderOpen, Package, Sparkles, Star } from "lucide-react";

import { formatProductPrice, products as baseProducts } from "@/data/products";
import { countByFolder } from "../lib/folders";
import { getAdminProductRows, getStorefrontProducts, loadAdminCatalogueState } from "../lib/catalogue";

export function DashboardPage() {
  const state = loadAdminCatalogueState();
  const rows = getAdminProductRows();
  const storefront = getStorefrontProducts();
  const newProducts = rows.filter((product) => product.isNew);
  const featuredCount = state.featuredSlugs.length;
  const hiddenCount = state.hiddenSlugs.length;
  const addedCount = state.added.length;
  const addedSlugs = state.added.map((p) => p.slug);
  const folderCounts = countByFolder(rows, addedSlugs);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-3xl">Dashboard</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Products are organised in the same folders as your shop collections. Open a folder to manage only those styles.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Package className="size-5" />} label="On storefront" value={String(storefront.length)} hint={`${baseProducts.length} in base catalogue`} />
        <StatCard icon={<Sparkles className="size-5" />} label="New arrivals" value={String(newProducts.length)} hint='Marked "new" in admin' />
        <StatCard icon={<Star className="size-5" />} label="Featured picks" value={String(featuredCount)} hint="Home page highlight" />
        <StatCard icon={<EyeOff className="size-5" />} label="Hidden / added" value={`${hiddenCount} / ${addedCount}`} hint="Hidden · admin-only new" />
      </div>

      <section>
        <h3 className="text-sm font-medium uppercase tracking-widest text-zinc-400">Catalogue folders</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {folderCounts.map(({ folder, count }) => (
            <Link
              key={folder.id}
              to="/admin/products"
              search={{ folder: folder.id }}
              className="flex items-start gap-3 border border-zinc-800 bg-zinc-900/50 p-4 transition hover:border-gold/40"
            >
              <FolderOpen className="mt-0.5 size-5 shrink-0 text-gold" />
              <span>
                <span className="block font-medium">{folder.name}</span>
                <span className="mt-1 block text-xs text-zinc-500">{folder.subtitle}</span>
                <span className="mt-2 inline-block text-sm text-gold">{count} products</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border border-zinc-800">
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
          <h3 className="text-sm font-medium uppercase tracking-widest">New & recent products</h3>
          <Link to="/admin/products/new" className="text-xs text-gold hover:underline">
            Add product
          </Link>
        </div>
        <ul className="divide-y divide-zinc-800">
          {newProducts.length ? (
            newProducts.slice(0, 8).map((product) => (
              <li key={product.slug} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
                <span>
                  <span className="font-medium">{product.name}</span>
                  <span className="ml-2 text-zinc-500">{product.code}</span>
                  {state.added.some((a) => a.slug === product.slug) ? (
                    <span className="ml-2 rounded bg-gold/20 px-1.5 py-0.5 text-[0.6rem] uppercase text-gold">Admin added</span>
                  ) : null}
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-zinc-400">{formatProductPrice(product.price)}</span>
                  <Link to="/admin/products/$slug/edit" params={{ slug: product.slug }} className="text-xs text-gold hover:underline">
                    Edit
                  </Link>
                </span>
              </li>
            ))
          ) : (
            <li className="px-4 py-8 text-center text-sm text-zinc-500">No products marked as new. Edit a product or add one from the catalogue list.</li>
          )}
        </ul>
      </section>
    </div>
  );
}

function StatCard({ icon, label, value, hint }: { icon: React.ReactNode; label: string; value: string; hint: string }) {
  return (
    <div className="border border-zinc-800 bg-zinc-900/60 p-4">
      <div className="flex items-center gap-2 text-zinc-400">{icon}</div>
      <p className="mt-3 text-[0.65rem] uppercase tracking-widest text-zinc-500">{label}</p>
      <p className="mt-1 font-serif text-3xl text-gold">{value}</p>
      <p className="mt-1 text-xs text-zinc-500">{hint}</p>
    </div>
  );
}