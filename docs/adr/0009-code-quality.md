# ADR-0009: Code quality and reuse rules

- Status: Accepted
- Date: 2026-12-28

## Decision

- **Reuse before writing.** Search `components/ui`, `lib/` and the feature's `index.ts` first. Second copy of the same logic → extract it.
- **Small units.** Files ≲ 200 lines, functions do one thing, components ≲ 100 lines of JSX.
- **Types are strict.** No `any`, no non-null `!` without a comment. Validate all external input (forms, actions, YAML, LLM output) with Zod.
- **Names say intent.** `scoreAttempt`, not `calc`. Files kebab-case; components PascalCase.
- **Comments explain why**, not what. Each exported function gets a one-line doc comment.
- **No dead code**, no commented-out blocks, no TODO without a plan item.
- **Errors:** fail loudly on the server, friendly message in UI (`error.tsx`).
- **Commits:** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`), one logical change each.
- Prettier formats, ESLint lints; CI blocks on both.

## Consequences

A consistent codebase any of us (or Claude) can pick up cold.
