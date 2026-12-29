import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight, Library } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardTitle } from "@/components/ui/card";
import { RequirePermission } from "@/features/auth/components/require-role";
import { PeoplePanel } from "@/features/people";

export const metadata = { title: "Admin · Lakshved" };

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin"
        subtitle="Invite people, set roles, and look after the question bank."
      />
      <Suspense fallback={<Card className="h-64" />}>
        <RequirePermission permission="people:invite">
          <PeoplePanel />
        </RequirePermission>
      </Suspense>
      <Link
        href="/admin/questions"
        className="rounded-card bg-surface hover:bg-panel flex max-w-3xl items-center gap-4 p-6"
      >
        <Library className="text-brand size-7 shrink-0" aria-hidden />
        <span className="min-w-0 flex-1 space-y-1">
          <CardTitle className="text-xl">Question bank</CardTitle>
          <span className="text-muted block">
            See every default question by subject, level and topic, and which topics need more.
          </span>
        </span>
        <ChevronRight className="text-muted size-5 shrink-0" aria-hidden />
      </Link>
      <Card className="max-w-3xl space-y-3">
        <p className="text-muted text-sm font-semibold tracking-wide uppercase">
          Planned for batch 4
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Add, edit or hide questions here, and upload a spreadsheet, with row checks</li>
          <li>Test settings: name, stage, questions, minutes, pass mark, order, assignee</li>
          <li>Bring back questions they got wrong</li>
        </ul>
      </Card>
    </div>
  );
}
