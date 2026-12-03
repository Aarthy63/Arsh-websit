import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { products as baseProducts, type Product } from "@/data/products";
import {
  CATALOGUE_UPDATED_EVENT,
  getStoreProduct,
  getStorefrontProducts,
  invalidateCatalogueCache,
  refreshStorefrontProducts,
} from "@/admin/lib/catalogue";

type CatalogueContextValue = {
  products: Product[];
  getProduct: (slug: string) => Product | undefined;
  refresh: () => void;
};

const CatalogueContext = createContext<CatalogueContextValue | null>(null);

export function CatalogueProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    typeof window !== "undefined" ? getStorefrontProducts() : baseProducts,
  );

  const sync = useCallback(() => {
    invalidateCatalogueCache();
    setProducts(getStorefrontProducts());
  }, []);

  useEffect(() => {
    sync();
    function onUpdate() {
      sync();
    }
    window.addEventListener(CATALOGUE_UPDATED_EVENT, onUpdate);
    return () => window.removeEventListener(CATALOGUE_UPDATED_EVENT, onUpdate);
  }, [sync]);

  const value = useMemo(
    () => ({
      products,
      getProduct: (slug: string) => products.find((product) => product.slug === slug) ?? getStoreProduct(slug),
      refresh: () => setProducts(refreshStorefrontProducts()),
    }),
    [products],
  );

  return <CatalogueContext.Provider value={value}>{children}</CatalogueContext.Provider>;
}

export function useCatalogue() {
  const context = useContext(CatalogueContext);
  if (!context) {
    return {
      products: typeof window !== "undefined" ? getStorefrontProducts() : baseProducts,
      getProduct: (slug: string) =>
        typeof window !== "undefined" ? getStoreProduct(slug) : baseProducts.find((product) => product.slug === slug),
      refresh: () => refreshStorefrontProducts(),
    };
  }
  return context;
}