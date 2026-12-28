---
name: content-authoring
description: Use when adding or editing roadmaps, skills, levels, tests or MCQ questions in content/.
---

# Content authoring (ADR-0006)

Core subjects for every role (DSA, OS, CN, DBMS, OOPs): `content/core/core.yaml` (ADR-0011). Edit here, never copy into a target.
Targets: `content/roadmaps/<id>.yaml` with `includes: [core]` (schema: `src/features/roadmap/domain/schema.ts`).
Tests: `content/question-banks/<skill>/<level>-<n>.yaml`.

## Test file shape (schema lands in Batch 3)

```yaml
id: rag-middle-1
skill: rag
level: middle
minutes: 25
questions:
  - id: rag-m1-q01 # never reuse or repurpose an id
    topic: re-ranking # must match a topic in the roadmap level
    kind: scenario # scenario | concept
    prompt: Your RAG bot returns relevant chunks but in the wrong order. What fixes this best?
    options:
      - { id: a, text: Increase chunk size }
      - { id: b, text: Add a cross-encoder re-ranker, correct: true }
      - { id: c, text: Lower temperature }
      - { id: d, text: Switch embedding model }
    explanation: Cross-encoders score query–chunk pairs jointly, so they reorder candidates far better than bi-encoder similarity.
    references:
      - {
          title: "Pinecone — Rerankers",
          url: "https://www.pinecone.io/learn/series/rag/rerankers/",
        }
```

## Rules

- 15–25 questions per paper; a stage needs ≥ 2 papers (80% on 2 different papers clears it); fits 20–30 minutes. ≥ 60% scenario-based at Middle/Advanced. Code questions ("What does this print?") welcome; code goes in a fenced block.
- Exactly one correct option, 4 options, plausible distractors, no "all of the above".
- Explanation ≤ 3 sentences; 1–2 reputable references (official docs, GeeksforGeeks, javatpoint, well-known blogs).
- Difficulty: Beginner = interview basics; Middle = 12–15 LPA interview; Advanced = 20 LPA bar.
- Every question needs an explanation: "the explanation is what teaches" (rows without one are rejected). Optional `bridge` line for analogies (e.g. "Coming from Java: …").
- Cover every topic of the level at least once across its tests.
- Run `npm test` — content is validated in CI.
