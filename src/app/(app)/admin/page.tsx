import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { RequirePermission } from "@/features/auth/components/require-role";
import { PeoplePanel } from "@/features/people";

export const metadata = { title: "Admin · Lakshved" };

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin"
        subtitle="Invite people, set roles, and later upload question sheets."
      />
      <Suspense fallback={<Card className="h-64" />}>
        <RequirePermission permission="people:invite">
          <PeoplePanel />
        </RequirePermission>
      </Suspense>
      <Card className="max-w-3xl space-y-3">
        <p className="text-muted text-sm font-semibold tracking-wide uppercase">
          Planned for batch 6
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Question bank upload from a spreadsheet template, with row checks</li>
          <li>Test settings: name, stage, questions, minutes, pass mark, order, assignee</li>
          <li>Bring back questions they got wrong</li>
        </ul>
      </Card>
    </div>
  );
}
