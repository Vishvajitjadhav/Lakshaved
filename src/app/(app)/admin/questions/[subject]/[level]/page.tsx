import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChevronLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { BankLevel } from "@/features/assessment";
import { loadBank } from "@/features/assessment/server";
import { RequirePermission } from "@/features/auth/components/require-role";
import { LEVEL_LABEL, levelSchema } from "@/features/roadmap";

type Params = Promise<{ subject: string; level: string }>;

export const metadata = { title: "Question bank · Admin · Lakshved" };

/** Every subject × level comes from the content files, so pages are known ahead of time. */
export async function generateStaticParams() {
  const { coverage } = await loadBank();
  return coverage.flatMap((s) => s.levels.map((l) => ({ subject: s.id, level: l.level })));
}

async function Level({ params }: { params: Params }) {
  const { subject, level: rawLevel } = await params;
  const level = levelSchema.safeParse(rawLevel);
  const bank = await loadBank();
  const s = bank.coverage.find((c) => c.id === subject);
  const coverage = level.success ? s?.levels.find((l) => l.level === level.data) : undefined;
  if (!s || !coverage) notFound();
  const prefix = `${s.id}/${coverage.level}/`;
  return (
    <>
      <PageHeader
        title={`${s.title} · ${LEVEL_LABEL[coverage.level]}`}
        subtitle={`${coverage.count} of ${coverage.target} questions across ${coverage.topics.length} topics.`}
      />
      <BankLevel
        subject={s.id}
        coverage={coverage}
        questions={bank.questions.filter((q) => q.subject === s.id && q.level === coverage.level)}
        issues={bank.issues.filter((i) => i.startsWith(prefix))}
      />
    </>
  );
}

export default function BankLevelPage({ params }: { params: Params }) {
  return (
    <div className="space-y-6">
      <Link
        href="/admin/questions"
        className="text-link inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline"
      >
        <ChevronLeft className="size-4" aria-hidden /> Question bank
      </Link>
      <Suspense fallback={<Card className="h-64" />}>
        <RequirePermission permission="content:manage">
          <Level params={params} />
        </RequirePermission>
      </Suspense>
    </div>
  );
}
