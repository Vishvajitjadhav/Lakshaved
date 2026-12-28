import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Roadmap } from "../domain/schema";

/** Groups → skills with a level badge and progress. Progress is 0 until attempts exist (Batch 3). */
export function SkillGrid({ roadmap }: { roadmap: Roadmap }) {
  return (
    <div className="space-y-12">
      {roadmap.groups.map((group) => (
        <section key={group.id} aria-labelledby={`g-${group.id}`} className="space-y-5">
          <h2 id={`g-${group.id}`} className="font-display text-2xl font-semibold">
            {group.title}
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {group.skills.map((skill) => (
              <li key={skill.id}>
                <Card className="flex h-full flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold">{skill.title}</h3>
                    <span className="bg-accent-soft text-accent shrink-0 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap">
                      Not started
                    </span>
                  </div>
                  <p className="text-muted flex-1 text-sm leading-relaxed">{skill.why}</p>
                  <Progress value={0} label={`${skill.title} progress`} />
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
