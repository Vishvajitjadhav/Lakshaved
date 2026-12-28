import { Suspense } from "react";
import { Chip } from "@/components/ui/chip";
import { Progress } from "@/components/ui/progress";
import {
  DailyAnalysis,
  FixTheseNext,
  Greeting,
  ReadinessGrid,
  ThreeThings,
} from "@/features/dashboard";
import { getDashboard } from "@/features/dashboard/server";
import { getCurrentUser } from "@/features/auth/server/session";
import { loadRoadmap } from "@/features/roadmap/server";

/** Dashboard (US-01). Renders demo data until Batches 3–4 connect real progress. */
export default async function DashboardPage() {
  const [d, roadmap] = await Promise.all([getDashboard(), loadRoadmap("ai-engineer")]);
  const coveredPct = (d.target.topicsCovered / d.target.topicsTotal) * 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-6 pb-2">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <Suspense fallback={<Greeting firstName="" />}>
              <UserGreeting />
            </Suspense>
            {d.isDemo && <Chip tone="idle">Demo data</Chip>}
          </div>
          <p className="text-muted text-lg">
            {d.target.name} is {d.target.daysLeft} days away. You are on track, with{" "}
            {d.target.spareDays} days to spare.
          </p>
        </div>
        <div className="w-full max-w-sm space-y-2">
          <div className="flex justify-between font-semibold">
            <span>Target covered</span>
            <span>
              {d.target.topicsCovered} of {d.target.topicsTotal} topics
            </span>
          </div>
          <Progress value={coveredPct} label="Target covered" />
        </div>
      </div>

      <ThreeThings tasks={d.today} />

      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <DailyAnalysis
          week={d.week}
          goal={d.dailyGoalMinutes}
          problemsRevised={d.problemsRevisedToday}
        />
        <FixTheseNext topics={d.weakTopics} />
      </div>

      <ReadinessGrid items={d.readiness} passMark={roadmap.passMark} />
    </div>
  );
}

async function UserGreeting() {
  const user = await getCurrentUser();
  return <Greeting firstName={user?.name.split(" ")[0] ?? ""} />;
}
