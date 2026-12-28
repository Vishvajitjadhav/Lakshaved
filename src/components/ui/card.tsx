import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** White card on the grey ground. `tone="panel"` = grey task/plan panel. */
export function Card({
  className,
  tone = "surface",
  ...props
}: ComponentProps<"section"> & { tone?: "surface" | "panel" }) {
  return (
    <section
      className={cn("rounded-card p-6", tone === "surface" ? "bg-surface" : "bg-panel", className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={cn("text-ink text-2xl font-semibold", className)} {...props} />;
}
