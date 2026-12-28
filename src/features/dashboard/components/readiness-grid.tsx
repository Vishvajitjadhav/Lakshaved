import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { READINESS_LABEL, readinessTone } from "../domain/rules";
import type { Readiness } from "../domain/types";

/** "How ready am I?": readiness per subject from test scores. */
export function ReadinessGrid({ items, passMark }: { items: Readiness[]; passMark: number }) {
  return (
    <Card className="space-y-5 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-semibold">How ready am I?</h2>
        <p className="text-muted">From test scores. {passMark}% clears a stage.</p>
      </div>
      <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((r) => {
          const tone = readinessTone(r.pct);
          return (
            <li key={r.subject} className="space-y-2">
              <div className="flex justify-between font-semibold">
                <span>{r.subject}</span>
                <span>
                  {r.pct}%<span className="sr-only">, {READINESS_LABEL[tone]}</span>
                </span>
              </div>
              <Progress value={r.pct} label={`${r.subject} readiness`} tone={tone} />
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
