import { Card } from "@/components/ui/card";
import { PageHeader } from "./page-header";

/** Honest placeholder for screens designed but not built yet. */
export function PlannedPage({
  title,
  subtitle,
  batch,
  points,
}: {
  title: string;
  subtitle: string;
  batch: number;
  points: string[];
}) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <Card className="max-w-3xl space-y-4">
        <p className="text-muted text-sm font-semibold tracking-wide uppercase">
          Planned for batch {batch}
        </p>
        <ul className="list-disc space-y-2 pl-5">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Card>
    </>
  );
}
