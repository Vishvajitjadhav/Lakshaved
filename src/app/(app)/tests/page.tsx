import { PlannedPage } from "@/components/layout/planned-page";

export default function TestsPage() {
  return (
    <PlannedPage
      title="Tests"
      subtitle="20 to 30 minutes, shuffled every time."
      batch={3}
      points={[
        "One question per screen with a progress bar and pass mark",
        "Explanation right after each answer: amber for wrong, never red",
        "Result: score vs pass mark, “Learn these, then go again” with links",
        "Try again with a fresh shuffle; wrong questions come back",
      ]}
    />
  );
}
