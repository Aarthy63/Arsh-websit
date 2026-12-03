import { createFileRoute } from "@tanstack/react-router";

import { NewProductPage } from "@/admin/pages/NewProductPage";

export const Route = createFileRoute("/admin/products/new")({
  head: () => ({ meta: [{ title: "Add product | ARSH admin" }] }),
  component: NewProductPage,
});