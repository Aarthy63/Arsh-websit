import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { FolderOpen, LayoutDashboard, LogOut, Package, Plus, Store } from "lucide-react";

import { isAdminSessionActive, setAdminSession } from "../lib/catalogue";
import { adminFolders } from "../lib/folders";
import { Button } from "@/components/ui/button";

const navLink =
  "flex items-center gap-2 border border-transparent px-3 py-2 text-xs uppercase tracking-widest text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-100";
const navActive = `${navLink} border-gold/40 text-gold`;

export function AdminShell() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  if (pathname === "/admin/login") {
    return <Outlet />;
  }

  if (typeof window !== "undefined" && !isAdminSessionActive()) {
    void navigate({ to: "/admin/login", replace: true });
    return null;
  }

  function logout() {
    setAdminSession(false);
    void navigate({ to: "/admin/login" });
  }

  return (
    <div className="dark min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 bg-zinc-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">ARSH catalogue admin</p>
            <h1 className="font-serif text-xl sm:text-2xl">Store management</h1>
            <p className="mt-1 font-mono text-[0.65rem] text-zinc-500">{pathname}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="outline" size="sm" className="rounded-none border-zinc-600 bg-transparent text-xs text-zinc-100">
              <Link to="/" target="_blank">
                <Store className="size-3.5" /> View storefront
              </Link>
            </Button>
            <Button type="button" variant="ghost" size="sm" className="rounded-none text-xs text-zinc-300" onClick={logout}>
              <LogOut className="size-3.5" /> Log out
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[14rem_1fr]">
        <nav className="flex flex-row flex-wrap gap-2 lg:flex-col lg:gap-1" aria-label="Admin navigation">
          <Link to="/admin" className={navLink} activeProps={{ className: navActive }}>
            <LayoutDashboard className="size-4" /> Dashboard
          </Link>
          <Link to="/admin/products" search={{ folder: undefined }} className={navLink} activeProps={{ className: navActive }}>
            <Package className="size-4" /> All products
          </Link>
          <Link to="/admin/products/new" className={navLink} activeProps={{ className: navActive }}>
            <Plus className="size-4" /> Add product
          </Link>
          <p className="hidden w-full pt-4 text-[0.6rem] uppercase tracking-[0.2em] text-zinc-600 lg:block">Catalogue folders</p>
          {adminFolders.map((folder) => (
            <Link
              key={folder.id}
              to="/admin/products"
              search={{ folder: folder.id }}
              className={`${navLink} lg:pl-5`}
              activeProps={{ className: navActive }}
            >
              <FolderOpen className="size-3.5 shrink-0 opacity-70" />
              <span className="truncate">{folder.name}</span>
            </Link>
          ))}
        </nav>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}