import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type ChipTone = "cleared" | "active" | "idle" | "level";

const tones: Record<ChipTone, string> = {
  cleared: "bg-success-soft text-success-ink", // Cleared
  active: "bg-brand text-brand-ink", // Working on it / This session
  idle: "bg-panel text-muted", // Not started / Later
  level: "bg-brand-soft text-ink", // Level 4
};

/** Small status label. Colour is never the only signal: the text says the state. */
export function Chip({ tone, className, ...props }: ComponentProps<"span"> & { tone: ChipTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-lg px-3 py-1 text-sm font-semibold whitespace-nowrap",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
