import { createFileRoute } from "@tanstack/react-router";

import { PortfolioShell } from "@/components/portfolio/PortfolioShell";

export const Route = createFileRoute("/portfolio")({
  component: PortfolioShell,
});