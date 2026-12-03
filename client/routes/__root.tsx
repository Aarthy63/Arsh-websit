import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { EnquiryDrawer } from "@/components/store/EnquiryDrawer";
import { StoreFooter } from "@/components/store/Footer";
import { StoreHeader } from "@/components/store/Header";
import { WhatsAppFloat } from "@/components/store/WhatsAppFloat";
import { EnquiryProvider } from "@/hooks/use-enquiry-list";
import { CatalogueProvider } from "@/hooks/use-catalogue";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-lg text-center">
        <p className="eyebrow text-muted-foreground">ARSH by Bushraa Sharif</p>
        <h1 className="display-title mt-4 text-7xl">404</h1>
        <h2 className="mt-4 font-serif text-2xl">This page could not be found</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">The page may have moved, but our latest collection is ready to explore.</p>
        <Link to="/shop" className="button-gold mt-7">Explore the collection</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-background px-4 py-20">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-3xl">This page did not load</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Something went wrong. You can try refreshing or return to the collection.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => { router.invalidate(); reset(); }} className="button-gold">Try again</button>
          <Link to="/" className="button-outline">Go home</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ARSH by Bushraa Sharif | Stitched & Unstitched Ethnic Wear" },
      { name: "description", content: "Discover elegant stitched and unstitched ethnic wear by ARSH. Browse the collection and enquire on WhatsApp." },
      { name: "author", content: "ARSH by Bushraa Sharif" },
      { property: "og:title", content: "ARSH by Bushraa Sharif" },
      { property: "og:description", content: "Discover elegant ethnic wear and enquire directly on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Poppins:wght@400;500;600&display=swap" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const isAdmin = useRouterState({ select: (state) => state.location.pathname.startsWith("/admin") });
  const isPortfolio = useRouterState({ select: (state) => state.location.pathname.startsWith("/portfolio") });

  return (
    <QueryClientProvider client={queryClient}>
      <CatalogueProvider>
        <EnquiryProvider>
          {isAdmin || isPortfolio ? (
            <Outlet />
          ) : (
            <>
              <StoreHeader />
              <main>
                <Outlet />
              </main>
              <StoreFooter />
              <WhatsAppFloat />
              <EnquiryDrawer />
            </>
          )}
        </EnquiryProvider>
      </CatalogueProvider>
    </QueryClientProvider>
  );
}
