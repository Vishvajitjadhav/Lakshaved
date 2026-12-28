import "server-only";
import type { DashboardData } from "../domain/types";

/**
 * Demo data mirroring the founder's dashboard design. Replaced by real queries in Batches 3–4
 * (attempts, revision queue, plan). The UI shows a "Demo data" label while `isDemo` is true.
 */
export const demoDashboard: DashboardData = {
  isDemo: true,
  firstName: "Vishvajit",
  target: {
    name: "AI engineer switch",
    daysLeft: 50,
    spareDays: 4,
    topicsCovered: 29,
    topicsTotal: 95,
  },
  today: [
    {
      id: "t1",
      kind: "test",
      minutes: 20,
      title: "Python, beginner, paper 2",
      detail: "15 new questions on mutability, functions and exceptions.",
      action: { label: "Start test", href: "/tests" },
      done: false,
    },
    {
      id: "t2",
      kind: "revise",
      minutes: 25,
      title: "Re-solve Two Sum and Koko",
      detail: "Last solved 7 days ago, so they are due now.",
      action: { label: "Open problems", href: "/dsa" },
      done: true,
    },
    {
      id: "t3",
      kind: "read",
      minutes: 15,
      title: "Chunking in RAG",
      detail: "From your RAG notes, then 3 quick questions.",
      action: { label: "Open note", href: "/ask" },
      done: false,
    },
  ],
  week: [
    { label: "Friday", minutes: 0, correct: 0, answered: 0 },
    { label: "Saturday", minutes: 90, correct: 22, answered: 30 },
    { label: "Sunday", minutes: 75, correct: 18, answered: 25 },
    { label: "Monday", minutes: 60, correct: 12, answered: 15 },
    { label: "Tuesday", minutes: 30, correct: 6, answered: 10 },
    { label: "Wednesday", minutes: 65, correct: 17, answered: 20 },
    { label: "Today", minutes: 25, correct: 12, answered: 15 },
  ],
  dailyGoalMinutes: 60,
  problemsRevisedToday: 2,
  weakTopics: [
    { topic: "Mutable default arguments", subject: "Python", timesWrong: 2 },
    { topic: "WHERE or HAVING", subject: "SQL", timesWrong: 1 },
    { topic: "Re-ranking", subject: "RAG", timesWrong: 1 },
  ],
  readiness: [
    { subject: "DSA", pct: 58 },
    { subject: "Python", pct: 32 },
    { subject: "SQL and DBMS", pct: 61 },
    { subject: "OOP and SOLID", pct: 66 },
    { subject: "OS and networks", pct: 40 },
    { subject: "Backend & APIs", pct: 55 },
    { subject: "System design", pct: 28 },
    { subject: "RAG and embeddings", pct: 70 },
    { subject: "LLM apps and agents", pct: 47 },
  ],
  news: [],
};
