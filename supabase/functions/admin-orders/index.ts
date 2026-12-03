import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey, X-Admin-Pin",
};

const ADMIN_PIN = Deno.env.get("ADMIN_PIN") ?? "arsh4242";

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function isAuthorized(req: Request) {
  return req.headers.get("X-Admin-Pin") === ADMIN_PIN;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (!isAuthorized(req)) {
    return json({ error: "Unauthorized" }, 401);
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  try {
    if (req.method === "GET") {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw new Error(error.message);
      return json({ orders: data ?? [] });
    }

    if (req.method === "PATCH") {
      const body = await req.json().catch(() => null);
      const { id, status, payment_status } = body as {
        id?: string;
        status?: string;
        payment_status?: string;
      };
      if (!id) return json({ error: "Missing order id" }, 400);

      const patch: Record<string, string> = {};
      if (status !== undefined) patch.status = String(status);
      if (payment_status !== undefined) patch.payment_status = String(payment_status);
      if (Object.keys(patch).length === 0) {
        return json({ error: "Nothing to update" }, 400);
      }

      const { error } = await supabase.from("orders").update(patch).eq("id", id);
      if (error) throw new Error(error.message);
      return json({ ok: true });
    }

    return json({ error: "Method not allowed" }, 405);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return json({ error: message }, 500);
  }
});
