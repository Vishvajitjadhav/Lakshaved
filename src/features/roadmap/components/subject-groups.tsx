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

type Group = Roadmap["groups"][number];

/** Subjects screen: core (every role, ADR-0011) first, then the target's own subjects. */
export function SubjectGroups({
  roadmap,
  progress = {},
}: {
  roadmap: Roadmap;
  progress?: SubjectProgress;
}) {
  const sections = [
    {
      id: "core",
      title: "Core for every role",
      note: "DSA and CS fundamentals. Product-based companies test these in every interview, so they are mandatory.",
      groups: roadmap.groups.filter((g) => g.core),
    },
    {
      id: "target",
      title: `${roadmap.title} subjects`,
      note: "What this target adds on top of the core.",
      groups: roadmap.groups.filter((g) => !g.core),
    },
  ].filter((s) => s.groups.length);

  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={`s-${section.id}`} className="space-y-4">
          <div className="space-y-1">
            <h2 id={`s-${section.id}`} className="text-[1.75rem] font-semibold">
              {section.title}
            </h2>
            <p className="text-muted">{section.note}</p>
          </div>
          <div className="grid items-start gap-6 xl:grid-cols-2">
            {section.groups.map((group) => (
              <GroupCard key={group.id} group={group} progress={progress} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function GroupCard({ group, progress }: { group: Group; progress: SubjectProgress }) {
  return (
    <Card className="md:p-7" aria-labelledby={`g-${group.id}`}>
      <h3 id={`g-${group.id}`} className="border-border border-b pb-4 text-2xl font-semibold">
        {group.title}
      </h3>
      <ul className="divide-border divide-y">
        {group.skills.map((skill) => {
          const p = progress[skill.id];
          const states = stageStates(p?.cleared ?? [], p?.started ?? false);
          const topics = LEVELS.reduce((n, l) => n + skill.levels[l].topics.length, 0);
          return (
            <li key={skill.id} className="flex flex-wrap items-center gap-3 py-4 sm:flex-nowrap">
              <div className="min-w-0 flex-1">
                <h4 className="text-lg font-semibold">{skill.title}</h4>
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
  );
}
