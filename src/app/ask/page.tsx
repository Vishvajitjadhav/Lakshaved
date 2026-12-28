import { PlannedPage } from "@/components/layout/planned-page";

export default function AskPage() {
  return (
    <PlannedPage
      title="Ask my notes"
      subtitle="Answers come only from what you uploaded, with the page they came from."
      batch={5}
      points={[
        "Upload PDFs and Markdown notes into your library",
        "Explain with AI (cited answers) or just find the page (no AI needed)",
        "Daily AI answer allowance; search and tests keep working when it runs out",
        "Quiz me on this, save to revision; open general questions in ChatGPT or Gemini",
      ]}
    />
  );
}
