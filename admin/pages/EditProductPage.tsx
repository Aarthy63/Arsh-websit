import { useMemo, useState } from "react";
import { Link, notFound, useParams } from "@tanstack/react-router";

import { AdminProductForm, draftToProduct, productToDraft, type AdminProductDraft } from "../components/AdminProductForm";
import { products as baseProducts } from "@/data/products";
import { getAdminProductRows, loadAdminCatalogueState, saveAdminCatalogueState } from "../lib/catalogue";
import { useCatalogue } from "@/hooks/use-catalogue";

export function EditProductPage() {
  const { slug } = useParams({ from: "/admin/products/$slug/edit" });
  const { refresh } = useCatalogue();
  const product = useMemo(() => getAdminProductRows().find((row) => row.slug === slug), [slug]);
  const [draft, setDraft] = useState<AdminProductDraft | null>(() => (product ? productToDraft(product) : null));
  const [message, setMessage] = useState("");

  if (!product || !draft) throw notFound();

  const isBase = baseProducts.some((row) => row.slug === slug);
  const isAdded = loadAdminCatalogueState().added.some((row) => row.slug === slug);

  function save() {
    const updated = draftToProduct(draft, slug);
    if (!updated) {
      setMessage("Invalid price or photo numbers.");
      return;
    }
    const state = loadAdminCatalogueState();
    if (isAdded) {
      saveAdminCatalogueState({
        ...state,
        added: state.added.map((item) => (item.slug === slug ? updated : item)),
      });
    } else if (isBase) {
      saveAdminCatalogueState({
        ...state,
        overrides: { ...state.overrides, [slug]: updated },
      });
    }
    refresh();
    setMessage("Saved — customer site updated in this browser.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-3xl">Edit product</h2>
          <p className="mt-2 text-sm text-zinc-400">{isAdded ? "Admin-only product" : isBase ? "Overrides base catalogue entry" : "Catalogue row"}</p>
        </div>
        <Link to="/products/$slug" params={{ slug }} target="_blank" className="text-xs text-gold hover:underline">
          Preview on storefront
        </Link>
      </div>
      {message ? <p className="text-sm text-emerald-400">{message}</p> : null}
      <AdminProductForm draft={draft} onChange={(patch) => setDraft((current) => (current ? { ...current, ...patch } : current))} onSubmit={save} submitLabel="Save changes" />
    </div>
  );
}