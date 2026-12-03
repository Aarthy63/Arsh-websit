import { createFileRoute } from "@tanstack/react-router";

import { EditProductPage } from "@/admin/pages/EditProductPage";

export const Route = createFileRoute("/admin/products/$slug/edit")({
  head: () => ({ meta: [{ title: "Edit product | ARSH admin" }] }),
  component: EditProductPage,
});