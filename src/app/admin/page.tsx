import { PlannedPage } from "@/components/layout/planned-page";

export default function AdminPage() {
  return (
    <PlannedPage
      title="Admin"
      subtitle="Upload a sheet, fix what the check finds, then assign it."
      batch={6}
      points={[
        "Question bank upload from a spreadsheet template",
        "Row checks: missing answer, duplicates, missing explanation (rejected)",
        "Test settings: name, source stage, questions, minutes, pass mark, order, assignee",
        "Bring back questions they got wrong",
      ]}
    />
  );
}
