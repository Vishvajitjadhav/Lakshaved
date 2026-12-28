import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Variants from the design (ADR-0010). Add one here + in the design doc; never restyle at the call site. */
export const buttonVariants = {
  primary: "bg-primary text-primary-ink hover:opacity-90", // graphite: the main action
  outline: "border-2 border-primary text-ink hover:bg-panel", // "Mark done", "Get the template"
  highlight: "bg-brand-soft text-ink hover:bg-panel", // soft Terracotta: "Retest only these", "Try again"
  ghost: "text-ink hover:bg-panel",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(
    "rounded-control inline-flex h-11 items-center justify-center gap-2 px-5 text-[0.9375rem] font-semibold transition disabled:pointer-events-none disabled:opacity-50",
    buttonVariants[variant],
    className,
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return <button className={buttonClass(variant, className)} {...props} />;
}
