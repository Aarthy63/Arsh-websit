import type { CartLineDetails } from "@/lib/shopping-storage";

export function OrderDetailsSummary({ details, compact = false }: { details: CartLineDetails; compact?: boolean }) {
  const rows = [
    { label: "Size / option", value: details.size },
    { label: "Quantity", value: String(details.quantity) },
    { label: "Postcode", value: details.postcode.trim() || "—" },
    ...(details.notes.trim() ? [{ label: "Notes", value: details.notes.trim() }] : []),
  ];

  if (compact) {
    return (
      <p className="text-left text-[0.62rem] leading-5 text-muted-foreground">
        <span className="font-medium text-foreground">Order:</span> {details.size} · Qty {details.quantity}
        {details.postcode.trim() ? ` · ${details.postcode.trim()}` : ""}
      </p>
    );
  }

  return (
    <dl className="grid gap-2 rounded-none border border-border bg-secondary/40 p-3 text-xs">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[7.5rem_1fr] gap-2">
          <dt className="text-muted-foreground">{row.label}</dt>
          <dd className="font-medium text-foreground">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}