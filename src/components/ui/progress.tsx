import { cn } from "@/lib/cn";

type ProgressProps = { value: number; label: string; className?: string };

/** Accessible progress bar. `value` is 0–100 and is clamped. */
export function Progress({ value, label, className }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn("bg-surface-2 h-2 w-full overflow-hidden rounded-full", className)}
    >
      <div className="bg-accent h-full rounded-full transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}
