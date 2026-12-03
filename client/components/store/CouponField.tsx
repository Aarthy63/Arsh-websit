import { Button } from "@/components/ui/button";

export function CouponField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium uppercase tracking-wider">Apply coupon code</label>
      <div className="flex gap-2">
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Try ARSH10 or WELCOME5"
          className="min-h-11 min-w-0 flex-1 border border-input bg-background px-3 text-sm outline-none focus:border-accent"
        />
        <Button type="button" variant="outline" className="shrink-0 rounded-none" onClick={() => onChange(value.trim())}>
          Apply
        </Button>
      </div>
      <p className="text-[0.65rem] text-muted-foreground">Sample preview codes · final discount confirmed by ARSH.</p>
    </div>
  );
}