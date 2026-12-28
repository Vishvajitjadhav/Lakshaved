export type TaskKind = "test" | "revise" | "read";

export type TodayTask = {
  id: string;
  kind: TaskKind;
  minutes: number;
  title: string;
  detail: string;
  action: { label: string; href: string };
  done: boolean;
};

/** `label` is the full day name ("Friday") or "Today"; the chart abbreviates it. */
export type DayStat = { label: string; minutes: number; correct: number; answered: number };

export type WeakTopic = { topic: string; subject: string; timesWrong: number };

export type Readiness = { subject: string; pct: number };

export type DashboardData = {
  isDemo: boolean;
  firstName: string;
  target: {
    name: string;
    daysLeft: number;
    spareDays: number;
    topicsCovered: number;
    topicsTotal: number;
  };
  today: TodayTask[];
  week: DayStat[]; // oldest → today (last item)
  dailyGoalMinutes: number;
  problemsRevisedToday: number;
  weakTopics: WeakTopic[];
  readiness: Readiness[];
  news: { title: string; href: string }[];
};
