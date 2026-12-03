import { createFileRoute } from "@tanstack/react-router";

import { LoginPage } from "@/admin/pages/LoginPage";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin login | ARSH" }] }),
  component: LoginPage,
});