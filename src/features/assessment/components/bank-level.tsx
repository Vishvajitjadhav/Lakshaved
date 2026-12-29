import { Check, FileText } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import type { LevelCoverage } from "../domain/coverage";
import type { BankQuestion } from "../domain/question";
import { BankIssues } from "./bank-overview";
import { QuestionText } from "./question-text";

const DIFFICULTY = { 1: "Easy", 2: "Medium", 3: "Hard" } as const;

/** Admin: one subject level, topic by topic, every question previewed as the learner sees it. */
export function BankLevel({
  subject,
  coverage,
  questions,
  issues,
}: {
  subject: string;
  coverage: LevelCoverage;
  questions: readonly BankQuestion[];
  issues: readonly string[];
}) {
  const folder = `content/question-banks/${subject}/${coverage.level}`;
  return (
    <div className="space-y-6">
      {issues.length > 0 && <BankIssues issues={issues} />}

      <Card tone="panel" className="space-y-2">
        <p className="flex items-center gap-2 font-semibold">
          <FileText className="size-5" aria-hidden /> How to change these questions
        </p>
        <p className="text-muted">
          Each topic is one file in <code className="font-mono text-sm">{folder}/</code>. Edit the
          file (format in <code className="font-mono text-sm">_TEMPLATE.yaml</code>), refresh this
          page to check it, then commit. Never reuse an id: a changed meaning gets a new id.
        </p>
      </Card>

      <Card className="md:p-7">
        <CardTitle className="mb-3 text-xl">Topics</CardTitle>
        <ul className="divide-border divide-y">
          {coverage.topics.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center gap-3 py-3">
              <a
                href={`#${t.id}`}
                className="text-link min-w-0 flex-1 font-semibold underline-offset-4 hover:underline"
              >
                {t.title}
              </a>
              <span className="text-muted text-sm">
                {t.count} / {t.target}
              </span>
              {t.count >= t.target ? (
                <Chip tone="cleared">Ready</Chip>
              ) : (
                <Chip tone={t.count === 0 ? "idle" : "level"}>Needs {t.target - t.count} more</Chip>
              )}
            </li>
          ))}
        </ul>
      </Card>

      {coverage.topics.map((t) => {
        const list = questions.filter((q) => q.topic === t.id);
        return (
          <section key={t.id} id={t.id} className="scroll-mt-24 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-semibold">{t.title}</h2>
              <code className="text-muted font-mono text-sm">{t.id}.yaml</code>
            </div>
            {list.length === 0 ? (
              <Card className="text-muted">No questions yet.</Card>
            ) : (
              <ol className="space-y-3">
                {list.map((q, i) => (
                  <li key={q.id}>
                    <QuestionPreview question={q} n={i + 1} />
                  </li>
                ))}
              </ol>
            )}
          </section>
        );
      })}
    </div>
  );
}

function QuestionPreview({ question: q, n }: { question: BankQuestion; n: number }) {
  const firstLine = q.prompt.split("\n")[0] ?? "";
  return (
    <details className="group bg-surface rounded-card">
      <summary className="hover:bg-panel rounded-card flex cursor-pointer list-none items-start gap-3 p-5">
        <span className="text-muted w-7 shrink-0 font-semibold">{n}.</span>
        <span className="min-w-0 flex-1">{firstLine}</span>
        <span className="hidden shrink-0 gap-2 sm:flex">
          <Chip tone="idle">{q.kind}</Chip>
          <Chip tone="idle">{DIFFICULTY[q.difficulty]}</Chip>
        </span>
      </summary>
      <div className="space-y-5 px-5 pb-6 sm:pl-15">
        <QuestionText prompt={q.prompt} />
        <ol className="space-y-2">
          {q.options.map((o) => (
            <li
              key={o.id}
              className={
                o.correct
                  ? "bg-success-soft text-success-ink rounded-control flex gap-3 px-4 py-2.5 font-semibold"
                  : "border-border rounded-control flex gap-3 border px-4 py-2.5"
              }
            >
              <span className="uppercase">{o.id}</span>
              <span className="min-w-0 flex-1">{o.text}</span>
              {o.correct && (
                <span className="flex items-center gap-1 text-sm">
                  <Check className="size-4" aria-hidden /> Correct
                </span>
              )}
            </li>
          ))}
        </ol>
        <dl className="space-y-3">
          <div>
            <dt className="font-semibold">Why</dt>
            <dd className="text-muted">{q.explanation}</dd>
          </div>
          {q.example && (
            <div>
              <dt className="font-semibold">Example</dt>
              <dd className="text-muted">{q.example}</dd>
            </div>
          )}
          {q.bridge && (
            <div>
              <dt className="font-semibold">Bridge</dt>
              <dd className="text-muted">{q.bridge}</dd>
            </div>
          )}
          <div>
            <dt className="font-semibold">Read more</dt>
            <dd>
              <ul className="space-y-1">
                {q.references.map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link underline underline-offset-4"
                    >
                      {r.title}
                    </a>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <p className="text-muted font-mono text-sm">
          id: {q.id}
          {q.tags.length > 0 && ` · tags: ${q.tags.join(", ")}`}
        </p>
      </div>
    </details>
  );
}
