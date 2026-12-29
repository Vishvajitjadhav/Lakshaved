import { describe, expect, it } from "vitest";
import { topicId } from "./topic";

describe("topicId", () => {
  it.each([
    ["deadlocks", "deadlocks"],
    ["functions and *args/**kwargs", "functions-and-args-kwargs"],
    ["OSI and TCP/IP models", "osi-and-tcp-ip-models"],
    ["graphs: BFS, DFS, shortest path", "graphs-bfs-dfs-shortest-path"],
    ["synchronisation: mutex, semaphore", "synchronisation-mutex-semaphore"],
    ["  HTTP/1.1 vs 2 vs 3 ", "http-1-1-vs-2-vs-3"],
  ])("%s → %s", (topic, id) => {
    expect(topicId(topic)).toBe(id);
  });
});
