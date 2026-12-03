import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage, validateAdminProductsSearch } from "@/admin/pages/ProductsPage";

export const Route = createFileRoute("/admin/products/")({
  validateSearch: validateAdminProductsSearch,
  head: () => ({ meta: [{ title: "Admin products | ARSH" }] }),
  component: ProductsPage,
});