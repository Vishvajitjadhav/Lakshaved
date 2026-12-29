import type { Question } from "../question";

/** A valid OS (Emerging) question; tests copy and break it. */
export const validQuestion = (): Question => ({
  id: "os-em-threads-01",
  topic: "processes-vs-threads",
  kind: "concept",
  difficulty: 1,
  prompt: "Which of these do threads of one process share?",
  options: [
    { id: "a", text: "Stack" },
    { id: "b", text: "Heap memory", correct: true },
    { id: "c", text: "Registers" },
    { id: "d", text: "Program counter" },
  ],
  explanation: "Threads share the heap and code; each has its own stack and registers.",
  references: [{ title: "GeeksforGeeks: threads", url: "https://www.geeksforgeeks.org/thread/" }],
  tags: [],
});
