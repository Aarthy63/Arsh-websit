export function StockBadge() {
  return (
    <p className="mt-2 inline-flex items-center gap-2 text-xs">
      <span className="size-2 rounded-full bg-emerald-600" aria-hidden />
      <span className="font-medium text-emerald-800">In stock — confirm size with ARSH</span>
    </p>
  );
}