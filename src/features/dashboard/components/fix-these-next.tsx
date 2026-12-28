import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { WeakTopic } from "../domain/types";

/** Weak topics from recent tests, with a one-click targeted retest. */
export function FixTheseNext({ topics }: { topics: WeakTopic[] }) {
  return (
    <Card className="flex flex-col md:p-7">
      <h2 className="border-border border-b pb-4 text-2xl font-semibold">Fix these next</h2>
      {topics.length ? (
        <ul className="divide-border flex-1 divide-y">
          {topics.map((t) => (
            <li key={t.topic} className="py-3.5">
              <p className="font-semibold">{t.topic}</p>
              <p className="text-muted">
                {t.subject}, wrong{" "}
                {t.timesWrong === 1
                  ? "once"
                  : t.timesWrong === 2
                    ? "twice"
                    : `${t.timesWrong} times`}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted flex-1 py-4">
          Nothing to fix yet. Take a test to see your weak spots.
        </p>
      )}
      <Link href="/tests" className={buttonClass("highlight", "mt-4 w-full")}>
        Retest only these
      </Link>
    </Card>
  );
}
