import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import { AdminProductForm, draftToProduct, type AdminProductDraft } from "../components/AdminProductForm";
import {
  getAdminProductRows,
  loadAdminCatalogueState,
  nextProductCode,
  saveAdminCatalogueState,
  slugifyName,
} from "../lib/catalogue";
import { useCatalogue } from "@/hooks/use-catalogue";

const emptyDraft = (): AdminProductDraft => ({
  name: "",
  code: nextProductCode(getAdminProductRows()),
  price: "",
  color: "",
  category: "stitched",
  occasion: "Everyday",
  photos: "1",
  isNew: true,
  description: "",
});

export function NewProductPage() {
  const navigate = useNavigate();
  const { refresh } = useCatalogue();
  const [draft, setDraft] = useState<AdminProductDraft>(emptyDraft);
  const [error, setError] = useState("");

  function save() {
    const slug = slugifyName(draft.name || "new-product");
    const product = draftToProduct(draft, slug);
    if (!product) {
      setError("Check name, price and at least one photo number (1–20).");
      return;
    }
    const state = loadAdminCatalogueState();
    if (state.added.some((item) => item.slug === slug) || getAdminProductRows().some((row) => row.slug === slug)) {
      setError("A product with this name/slug already exists — change the name.");
      return;
    }
    saveAdminCatalogueState({
      ...state,
      added: [...state.added, product],
      featuredSlugs: product.isNew ? [...state.featuredSlugs, product.slug] : state.featuredSlugs,
    });
    refresh();
    void navigate({ to: "/admin/products/$slug/edit", params: { slug: product.slug } });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl">Add new product</h2>
        <p className="mt-2 text-sm text-zinc-400">Appears on the customer shop immediately after save (this browser).</p>
      </div>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
      <AdminProductForm draft={draft} onChange={(patch) => setDraft((current) => ({ ...current, ...patch }))} onSubmit={save} submitLabel="Save & publish to storefront" />
    </div>
  );
}