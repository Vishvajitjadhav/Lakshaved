import { TodayDate } from "@/components/layout/today-date";
import { Card, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { roadmapStats, SkillGrid } from "@/features/roadmap";
import { loadRoadmap } from "@/features/roadmap/server";

/** "Today" dashboard (US-01). Static data until auth + attempts land (Batches 2–3). */
export default async function TodayPage() {
  const roadmap = await loadRoadmap("ai-engineer");
  const stats = roadmapStats(roadmap);

  return (
    <div className="space-y-14">
      <header className="space-y-3">
        <TodayDate />
        <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          One focused test a day.
        </h1>
        <p className="text-muted max-w-2xl text-lg leading-relaxed">{roadmap.goal}</p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        <Card className="space-y-4 md:col-span-2">
          <CardTitle>Today&apos;s goal</CardTitle>
          <p className="text-muted">
            Take one {roadmap.testMinutes.min}–{roadmap.testMinutes.max} minute test, review weak
            topics, then retake to clear the level.
          </p>
          <Progress value={0} label="Today's goal" />
        </Card>
        <Card className="space-y-2">
          <CardTitle>{roadmap.title} roadmap</CardTitle>
          <p className="text-muted text-sm">
            {stats.skills} skills · {stats.tests} tests · 3 levels
          </p>
        </Card>
      </div>

      <SkillGrid roadmap={roadmap} />
    </div>
  );
}
