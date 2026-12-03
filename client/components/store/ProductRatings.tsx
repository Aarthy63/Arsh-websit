import { Star } from "lucide-react";

export function ProductRatings({ rating = 4.8, reviewCount = 12 }: { rating?: number; reviewCount?: number }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-0.5 text-foreground">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className={`size-3.5 ${index < Math.round(rating) ? "fill-gold text-gold" : "text-muted-foreground/40"}`} />
        ))}
      </span>
      <span>
        {rating.toFixed(1)} · {reviewCount} reviews <span className="text-muted-foreground">(preview)</span>
      </span>
    </div>
  );
}