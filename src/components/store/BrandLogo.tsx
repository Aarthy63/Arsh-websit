import { cn } from "@/lib/utils";

type BrandLogoProps = {
  /** `light` = pale header; `dark` = navy footer / admin */
  variant?: "light" | "dark";
  className?: string;
};

const LOGO_VERSION = "8";
const dressEmblem = `/images/arsh-dress-emblem.png?v=${LOGO_VERSION}`;

export function BrandLogo({ variant = "light", className }: BrandLogoProps) {
  const onDark = variant === "dark";

  return (
    <span
      className={cn("inline-flex flex-col items-center text-center leading-none", className)}
      role="img"
      aria-label="ARSH by Bushraa Sharif"
    >
      <span
        className={cn(
          "font-serif font-semibold tracking-[0.12em]",
          onDark ? "text-[2.15rem] text-primary-foreground" : "text-[1.85rem] text-primary",
        )}
      >
        ARSH
      </span>
      <span className="mt-1.5 text-[0.5rem] font-medium uppercase tracking-[0.34em] text-gold">By Bushraa Sharif</span>
      <img src={dressEmblem} alt="" aria-hidden className="mt-2 h-[1.2rem] w-auto object-contain" />
    </span>
  );
}