import { PlannedPage } from "@/components/layout/planned-page";

export default function PlanPage() {
  return (
    <PlannedPage
      title="My plan"
      subtitle="Set the target. The app works out what each day needs."
      batch={4}
      points={[
        "Targets as tabs (e.g. AI engineer, a company interview)",
        "Days left and minutes per day; on-track verdict with spare days",
        "One fifth of the time kept for revision and tests",
        "Covered-so-far per subject and this week's minutes split",
        "Go deep: one subject for 45 min to 2.5 h; the target plan re-plans itself",
        "Interview prep from company, JD and resume (Batch 5, with your own AI key)",
      ]}
    />
  );
}
