import { Card } from "@/components/ui/card";
import { Chip, type ChipTone } from "@/components/ui/chip";
import { LEVEL_LABEL, LEVELS, type Level, type Roadmap } from "../domain/schema";
import { stageStates, type StageState } from "../domain/stage";

const TONE: Record<StageState, ChipTone> = { cleared: "cleared", active: "active", idle: "idle" };
const STATE_LABEL: Record<StageState, string> = {
  cleared: "cleared",
  active: "working on it",
  idle: "not started",
};

/** Cleared stages per skill id. Empty until attempts exist (Batch 3). */
export type SubjectProgress = Record<string, { cleared: Level[]; started: boolean }>;

/** Subjects screen: groups → subjects with Beginner / Middle / Advanced stage chips. */
export function SubjectGroups({
  roadmap,
  progress = {},
}: {
  roadmap: Roadmap;
  progress?: SubjectProgress;
}) {
  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      {roadmap.groups.map((group) => (
        <Card key={group.id} className="md:p-7" aria-labelledby={`g-${group.id}`}>
          <h2
            id={`g-${group.id}`}
            className="border-border border-b pb-4 text-[1.625rem] font-semibold"
          >
            {group.title}
          </h2>
          <ul className="divide-border divide-y">
            {group.skills.map((skill) => {
              const p = progress[skill.id];
              const states = stageStates(p?.cleared ?? [], p?.started ?? false);
              const topics = LEVELS.reduce((n, l) => n + skill.levels[l].topics.length, 0);
              return (
                <li
                  key={skill.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-4"
                >
                  <div className="min-w-40">
                    <h3 className="font-sans text-lg font-semibold">{skill.title}</h3>
                    <p className="text-muted">{topics} topics</p>
                  </div>
                  <ul
                    className="grid shrink-0 grid-cols-3 gap-1.5"
                    aria-label={`${skill.title} stages`}
                  >
                    {LEVELS.map((l) => (
                      <li key={l}>
                        <Chip tone={TONE[states[l]]} className="h-9 w-[5.5rem]">
                          {LEVEL_LABEL[l]}
                          <span className="sr-only">, {STATE_LABEL[states[l]]}</span>
                        </Chip>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Card>
      ))}
    </div>
  );
}
