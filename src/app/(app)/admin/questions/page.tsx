import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { BankOverview } from "@/features/assessment";
import { loadBank } from "@/features/assessment/server";
import { RequirePermission } from "@/features/auth/components/require-role";

export const metadata = { title: "Question bank · Admin · Lakshved" };

async function Overview() {
  const bank = await loadBank();
  return <BankOverview coverage={bank.coverage} issues={bank.issues} />;
}

export default function QuestionBankPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Question bank"
        subtitle="Default questions for every subject and level, read from the content files."
      />
      <Suspense fallback={<Card className="h-64" />}>
        <RequirePermission permission="content:manage">
          <Overview />
        </RequirePermission>
      </Suspense>
    </div>
  );
}
