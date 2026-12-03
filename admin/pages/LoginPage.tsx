import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";

import { ADMIN_PREVIEW_PIN, isAdminSessionActive, setAdminSession } from "../lib/catalogue";
import { Button } from "@/components/ui/button";

export function LoginPage() {
  const navigate = useNavigate();
  const [pin, setPin] = useState("");

  if (typeof window !== "undefined" && isAdminSessionActive()) {
    void navigate({ to: "/admin", replace: true });
    return null;
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (pin.trim() === ADMIN_PREVIEW_PIN) {
      setAdminSession(true);
      void navigate({ to: "/admin" });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 text-zinc-100">
      <div className="w-full max-w-md border border-zinc-800 bg-zinc-900 p-8">
        <p className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">ARSH admin</p>
        <h1 className="mt-2 font-serif text-3xl">Sign in</h1>
        <p className="mt-3 text-sm text-zinc-400">Manage products, new arrivals and what appears on your storefront.</p>
        <form className="mt-8 space-y-4" onSubmit={submit}>
          <label className="block text-xs">
            Admin PIN (preview)
            <input
              type="password"
              value={pin}
              onChange={(event) => setPin(event.target.value)}
              className="mt-2 min-h-11 w-full border border-zinc-700 bg-zinc-950 px-3 text-sm"
              placeholder="Enter PIN"
              autoComplete="current-password"
            />
          </label>
          <p className="text-[0.65rem] text-zinc-500">
            Default preview PIN: {ADMIN_PREVIEW_PIN} — change in <code className="text-zinc-400">src/admin/lib/catalogue.ts</code>.
          </p>
          <Button type="submit" className="button-gold min-h-11 w-full">
            Open admin panel
          </Button>
        </form>
        <Link to="/" className="mt-6 block text-center text-xs text-zinc-500 hover:text-zinc-300">
          Back to customer site
        </Link>
      </div>
    </div>
  );
}