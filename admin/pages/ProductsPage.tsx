import { useMemo, useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { ChevronDown, FolderOpen, LayoutList } from "lucide-react";

import {
  getAdminProductRows,
  loadAdminCatalogueState,
  saveAdminCatalogueState,
  type AdminCatalogueState,
} from "../lib/catalogue";
import { adminFolders, groupProductsByFolder, type AdminFolderId } from "../lib/folders";
import { AdminProductRow } from "../components/AdminProductRow";
import { useCatalogue } from "@/hooks/use-catalogue";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/products";

export type AdminProductsSearch = {
  folder?: AdminFolderId;
};

export function validateAdminProductsSearch(search: Record<string, unknown>): AdminProductsSearch {
  const folder = search["folder"];
  const valid = adminFolders.some((item) => item.id === folder);
  return valid ? { folder: folder as AdminFolderId } : {};
}

const tableHead = (
  <thead className="border-b border-zinc-800 bg-zinc-900/80 text-[0.65rem] uppercase tracking-widest text-zinc-500">
    <tr>
      <th className="px-3 py-3">Select</th>
      <th className="px-3 py-3">Product</th>
      <th className="px-3 py-3">Price</th>
      <th className="px-3 py-3">Flags</th>
      <th className="px-3 py-3">Storefront</th>
      <th className="px-3 py-3">Actions</th>
    </tr>
  </thead>
);

export function ProductsPage() {
  const search = useSearch({ from: "/admin/products/" }) as AdminProductsSearch;
  const navigate = useNavigate({ from: "/admin/products/" });
  const { refresh } = useCatalogue();
  const [filter, setFilter] = useState<"all" | "new" | "hidden" | "featured">("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [view, setView] = useState<"folders" | "list">("folders");
  const [openFolders, setOpenFolders] = useState<Set<AdminFolderId>>(() => new Set(adminFolders.map((f) => f.id)));

  const rows = getAdminProductRows();
  const state = loadAdminCatalogueState();
  const addedSlugs = state.added.map((p) => p.slug);

  const visibleRows = useMemo(() => {
    return rows.filter((product) => {
      const hidden = state.hiddenSlugs.includes(product.slug);
      const featured = state.featuredSlugs.includes(product.slug);
      if (filter === "new") return product.isNew;
      if (filter === "hidden") return hidden;
      if (filter === "featured") return featured;
      return true;
    });
  }, [filter, rows, state.featuredSlugs, state.hiddenSlugs]);

  const folderGroups = useMemo(() => groupProductsByFolder(visibleRows, addedSlugs), [visibleRows, addedSlugs]);

  const activeFolderMeta = search.folder ? adminFolders.find((f) => f.id === search.folder) : null;

  function persist(next: AdminCatalogueState) {
    saveAdminCatalogueState(next);
    refresh();
  }

  function toggleSelect(slug: string) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  function toggleHidden(slug: string) {
    const current = loadAdminCatalogueState();
    const hidden = new Set(current.hiddenSlugs);
    if (hidden.has(slug)) hidden.delete(slug);
    else hidden.add(slug);
    persist({ ...current, hiddenSlugs: [...hidden] });
  }

  function toggleFeatured(slug: string) {
    const current = loadAdminCatalogueState();
    const featured = new Set(current.featuredSlugs);
    if (featured.has(slug)) featured.delete(slug);
    else featured.add(slug);
    persist({ ...current, featuredSlugs: [...featured] });
  }

  function bulkFeatured(add: boolean) {
    const current = loadAdminCatalogueState();
    const featured = new Set(current.featuredSlugs);
    for (const slug of selected) {
      if (add) featured.add(slug);
      else featured.delete(slug);
    }
    persist({ ...current, featuredSlugs: [...featured] });
    setSelected(new Set());
  }

  function toggleFolderOpen(id: AdminFolderId) {
    setOpenFolders((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function clearFolderFilter() {
    void navigate({ search: {} });
  }

  function renderTable(productList: Product[]) {
    if (!productList.length) {
      return <p className="px-4 py-6 text-center text-sm text-zinc-500">No products in this folder for the current filter.</p>;
    }
    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-sm">
          {tableHead}
          <tbody className="divide-y divide-zinc-800">
            {productList.map((product) => (
              <AdminProductRow
                key={product.slug}
                product={product}
                hidden={state.hiddenSlugs.includes(product.slug)}
                featured={state.featuredSlugs.includes(product.slug)}
                isAdminOnly={state.added.some((a) => a.slug === product.slug)}
                selected={selected.has(product.slug)}
                onToggleSelect={() => toggleSelect(product.slug)}
                onToggleHidden={() => toggleHidden(product.slug)}
                onToggleFeatured={() => toggleFeatured(product.slug)}
              />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  const groupsToShow = search.folder ? folderGroups.filter((group) => group.folder.id === search.folder) : folderGroups;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl">{activeFolderMeta ? activeFolderMeta.name : "All products"}</h2>
          <p className="mt-2 text-sm text-zinc-400">
            {activeFolderMeta ? activeFolderMeta.subtitle : "Browse by catalogue folder — same groups as your shop collections."}
          </p>
          {activeFolderMeta?.shopCollection ? (
            <Link to="/shop" search={{ collection: activeFolderMeta.shopCollection }} target="_blank" className="mt-2 inline-block text-xs text-gold hover:underline">
              View this folder on storefront
            </Link>
          ) : null}
          {search.folder === "admin-added" ? (
            <p className="mt-1 text-xs text-zinc-500">Image files live under public/images/products/ on the site.</p>
          ) : null}
        </div>
        <Button asChild className="button-gold rounded-none">
          <Link to="/admin/products/new">Add new product</Link>
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["all", "new", "featured", "hidden"] as const).map((value) => (
            <Button
              key={value}
              type="button"
              variant={filter === value ? "default" : "outline"}
              className="rounded-none text-xs uppercase tracking-wider"
              onClick={() => setFilter(value)}
            >
              {value}
            </Button>
          ))}
          {search.folder ? (
            <Button type="button" variant="ghost" className="rounded-none text-xs" onClick={clearFolderFilter}>
              All folders
            </Button>
          ) : null}
        </div>
        <div className="flex gap-1 border border-zinc-800">
          <Button
            type="button"
            size="sm"
            variant={view === "folders" ? "default" : "ghost"}
            className="rounded-none"
            onClick={() => setView("folders")}
            title="Folder view"
          >
            <FolderOpen className="size-4" />
          </Button>
          <Button
            type="button"
            size="sm"
            variant={view === "list" ? "default" : "ghost"}
            className="rounded-none"
            onClick={() => setView("list")}
            title="List view"
          >
            <LayoutList className="size-4" />
          </Button>
        </div>
      </div>

      {selected.size ? (
        <div className="flex flex-wrap items-center gap-2 border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs">
          <span>{selected.size} selected</span>
          <Button type="button" size="sm" variant="outline" className="rounded-none" onClick={() => bulkFeatured(true)}>
            Feature on home
          </Button>
          <Button type="button" size="sm" variant="ghost" className="rounded-none" onClick={() => bulkFeatured(false)}>
            Remove featured
          </Button>
        </div>
      ) : null}

      {view === "list" ? (
        <div className="border border-zinc-800">{renderTable(search.folder ? (groupsToShow[0]?.products ?? []) : visibleRows)}</div>
      ) : (
        <div className="space-y-4">
          {groupsToShow.map(({ folder, products: folderProducts }) => {
            const isOpen = search.folder ? true : openFolders.has(folder.id);
            return (
              <section key={folder.id} className="border border-zinc-800 bg-zinc-900/30">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  onClick={() => toggleFolderOpen(folder.id)}
                  aria-expanded={isOpen}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <FolderOpen className="size-5 shrink-0 text-gold" />
                    <span>
                      <span className="block font-medium">{folder.name}</span>
                      <span className="block text-xs text-zinc-500">{folder.subtitle}</span>
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-zinc-400">
                    {folderProducts.length} items
                    <ChevronDown className={`size-4 transition ${isOpen ? "rotate-180" : ""}`} />
                  </span>
                </button>
                {isOpen ? <div className="border-t border-zinc-800">{renderTable(folderProducts)}</div> : null}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}