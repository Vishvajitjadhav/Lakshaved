# ADR-0005: Testing strategy and rules

- Status: Accepted
- Date: 2026-12-28

## Context

Scores and level progression are the product's core promise; a scoring bug destroys trust.

## Decision

| Layer                              | Tool                      | Rule                                                                                         |
| ---------------------------------- | ------------------------- | -------------------------------------------------------------------------------------------- |
| Domain logic (`features/*/domain`) | Vitest                    | **Required.** Every rule has tests incl. edge cases. Target ≥ 90% coverage                   |
| Content (`content/**`)             | Vitest + Zod              | Every YAML file validated in CI                                                              |
| Components                         | Vitest + Testing Library  | Required for interactive components (timer, question, forms). Query by role/label, not class |
| Server actions                     | Vitest                    | Validation + authorisation paths                                                             |
| E2E                                | Playwright (from Batch 3) | Critical flows: sign in → take test → result → retake                                        |
| LLM features                       | Fixture tests             | Prompt output parsed by Zod against recorded fixtures; no live calls in CI                   |

Rules

- Tests sit next to code: `thing.ts` → `thing.test.ts`.
- Every bug fix starts with a failing regression test.
- `npm run check` (typecheck, lint, tests) must pass before commit; CI also runs format check and build.
- Each batch ends with a test report in `docs/reports/testing/`.

## Consequences

Slightly slower feature work; refactors are safe.
