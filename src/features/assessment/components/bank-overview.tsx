import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Progress } from "@/components/ui/progress";
import { LEVEL_LABEL } from "@/features/roadmap";
import type { LevelCoverage, SubjectCoverage } from "../domain/coverage";

/** Admin: every subject → level with question counts and "needs more" warnings. */
export function BankOverview({
  coverage,
  issues,
}: {
  coverage: readonly SubjectCoverage[];
  issues: readonly string[];
}) {
  const total = coverage.reduce((n, s) => n + s.levels.reduce((m, l) => m + l.count, 0), 0);
  return (
    <div className="space-y-6">
      {issues.length > 0 && <BankIssues issues={issues} />}
      <p className="text-muted">
        {total} questions in the default bank. Click a level to read every question.
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        {coverage.map((subject) => (
          <Card key={subject.id} className="space-y-4 md:p-7">
            <CardTitle className="text-xl">{subject.title}</CardTitle>
            <ul className="divide-border divide-y">
              {subject.levels.map((l) => (
                <li key={l.level}>
                  <LevelRow subject={subject} level={l} />
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

function LevelRow({ subject, level: l }: { subject: SubjectCoverage; level: LevelCoverage }) {
  const label = `${subject.title} · ${LEVEL_LABEL[l.level]}`;
  return (
    <Link
      href={`/admin/questions/${subject.id}/${l.level}`}
      className="hover:bg-panel rounded-control -mx-3 flex items-center gap-4 px-3 py-3"
      aria-label={`${label}: ${l.count} of ${l.target} questions`}
    >
      <span className="w-24 shrink-0 font-semibold">{LEVEL_LABEL[l.level]}</span>
      <span className="min-w-0 flex-1 space-y-1.5">
        <Progress
          value={(l.count / l.target) * 100}
          label={`${label} bank`}
          tone={l.count >= l.target ? "success" : "brand"}
        />
        <span className="text-muted block text-sm">
          {l.count} / {l.target} questions
        </span>
      </span>
      <StatusChip level={l} />
      <ChevronRight className="text-muted size-5 shrink-0" aria-hidden />
    </Link>
  );
}

export function StatusChip({ level: l }: { level: LevelCoverage }) {
  if (l.count === 0) return <Chip tone="idle">Empty</Chip>;
  if (l.shortTopics === 0) return <Chip tone="cleared">Ready</Chip>;
  return (
    <Chip tone="level">
      {l.shortTopics} {l.shortTopics === 1 ? "topic needs" : "topics need"} more
    </Chip>
  );
}

/** Problems in the YAML files. CI fails on these, so this only shows during local editing. */
export function BankIssues({ issues }: { issues: readonly string[] }) {
  return (
    <Card className="border-wrong space-y-3 border-2 md:p-7" role="alert">
      <CardTitle className="text-wrong-ink text-xl">
        {issues.length} {issues.length === 1 ? "problem" : "problems"} in the question files
      </CardTitle>
      <p className="text-muted">These questions are left out until the file is fixed.</p>
      <ul className="space-y-1 font-mono text-sm">
        {issues.map((i) => (
          <li key={i} className="break-words">
            {i}
          </li>
        ))}
      </ul>
    </Card>
  );
}
