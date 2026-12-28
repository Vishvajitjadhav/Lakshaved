import { cn } from "@/lib/cn";

/** "The V of vedh, to pierce, aimed at one dot." Terracotta V + dot in currentColor (ADR-0014). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 44" aria-hidden className={cn("h-8 w-auto", className)}>
      <path
        d="M6 6 L20 28 L34 6"
        fill="none"
        stroke="var(--brand)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="39" r="4.5" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-2xl font-semibold tracking-tight">Lakshved</span>
    </span>
  );
}
