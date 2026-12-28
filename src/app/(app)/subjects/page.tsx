import { PageHeader } from "@/components/layout/page-header";
import { Chip } from "@/components/ui/chip";
import { roadmapStats, SubjectGroups } from "@/features/roadmap";
import { loadRoadmap } from "@/features/roadmap/server";

const FOUR_THINGS = [
  ["Notes", "Your write-ups and PDFs, searchable."],
  ["Questions", "Interview Q&A with a worked example."],
  ["Scenarios", "“What would you do if…” decisions and trade-offs."],
  ["Tests", "20 to 30 minutes, shuffled every time."],
] as const;

export default async function SubjectsPage() {
  const roadmap = await loadRoadmap("ai-engineer");
  const stats = roadmapStats(roadmap);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subjects"
        subtitle={`${stats.skills} subjects for the ${roadmap.title} target. Score ${roadmap.passMark}% on ${roadmap.papersToClear} different papers to clear a stage.`}
      />
      <div className="-mt-4 flex flex-wrap gap-3" aria-label="Legend">
        <Chip tone="cleared">Cleared</Chip>
        <Chip tone="active">Working on it</Chip>
        <Chip tone="idle" className="bg-surface">
          Not started
        </Chip>
      </div>
      <SubjectGroups roadmap={roadmap} />
      <section className="rounded-card bg-sidebar text-sidebar-ink space-y-5 p-6 md:p-7">
        <h2 className="text-2xl font-semibold">Every subject opens to the same four things</h2>
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FOUR_THINGS.map(([title, text]) => (
            <div key={title} className="space-y-1">
              <dt className="text-highlight dark:text-brand text-lg font-semibold">{title}</dt>
              <dd className="opacity-90">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
