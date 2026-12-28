import { cn } from "@/lib/cn";

export type ProgressTone = "brand" | "success" | "neutral" | "link";

const tones: Record<ProgressTone, string> = {
  brand: "bg-brand",
  success: "bg-success",
  neutral: "bg-neutral-bar",
  link: "bg-link",
};

type ProgressProps = { value: number; label: string; tone?: ProgressTone; className?: string };

/** Accessible progress bar. `value` is 0–100 and is clamped. */
export function Progress({ value, label, tone = "brand", className }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn("bg-panel h-2.5 w-full overflow-hidden rounded-full", className)}
    >
      <div
        className={cn("h-full rounded-full transition-all", tones[tone])}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
