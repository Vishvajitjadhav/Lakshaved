import type { ReactNode } from "react";

/** Page title + one-line subtitle, as on every screen of the design. */
export function PageHeader({
  title,
  subtitle,
  aside,
}: {
  title: string;
  subtitle: string;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
      <div className="space-y-1.5">
        <h1 className="text-4xl font-semibold md:text-[2.75rem]">{title}</h1>
        <p className="text-muted text-lg">{subtitle}</p>
      </div>
      {aside}
    </div>
  );
}
