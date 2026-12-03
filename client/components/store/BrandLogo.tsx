import { cn } from "@/lib/utils";

type BrandLogoProps = {
  /** `light` = pale header; `dark` = navy footer / admin */
  variant?: "light" | "dark";
  className?: string;
  showTagline?: boolean;
};

const LOGO_VERSION = "8";
const dressEmblem = `/images/arsh-dress-emblem.png?v=${LOGO_VERSION}`;

export function BrandLogo({ variant = "light", className, showTagline = false }: BrandLogoProps) {
  const onDark = variant === "dark";

  const titleClass = cn(
    "font-serif font-semibold tracking-[0.12em]",
    onDark ? "text-[2.15rem] text-primary-foreground" : "text-[1.85rem] text-primary",
  );

  const bylineClass = cn(
    "font-medium uppercase text-gold",
    showTagline ? "text-[0.55rem] tracking-[0.22em]" : "mt-1.5 text-[0.5rem] tracking-[0.34em]",
  );

  const emblemClass = cn("shrink-0 object-contain", showTagline ? "h-12 w-auto" : "mt-2 h-[1.2rem] w-auto");

  return (
    <span
      className={cn(
        "inline-flex leading-none",
        showTagline ? "flex-row items-center gap-3 text-left" : "flex-col items-center text-center",
        className,
      )}
      role="img"
      aria-label="ARSH by Bushraa Sharif"
    >
      {showTagline ? <img src={dressEmblem} alt="" aria-hidden className={emblemClass} /> : null}
      <span className={showTagline ? "min-w-0" : undefined}>
        <span className={titleClass}>ARSH</span>
        <span className={bylineClass}>By Bushraa Sharif</span>
        {showTagline ? <span className="mt-0.5 block text-[0.65rem] text-muted-foreground">Wear your style</span> : null}
      </span>
      {!showTagline ? <img src={dressEmblem} alt="" aria-hidden className={emblemClass} /> : null}
    </span>
  );
}