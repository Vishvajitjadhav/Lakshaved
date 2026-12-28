---
name: testing
description: Use when writing, fixing or reviewing tests, or before finishing any change in Lakshaved. Encodes ADR-0005.
---

# Testing rules (ADR-0005)

- Co-locate: `x.ts` → `x.test.ts`. Vitest + Testing Library; jsdom env.
- **Domain logic must be tested** with edge cases (0%, 100%, exact pass mark, empty answers, timeouts).
- Components: query by role/label/text; assert behaviour, not classes.
- Content YAML: schema tests must cover every file (they loop over the folder — keep it that way).
- LLM: test parsing/validation against fixtures in `__fixtures__/`; never call real APIs in tests.
- Bug fix = failing regression test first.
- Done means `npm run check` passes (and `npm run build` for route/config changes).
- At batch end, write `docs/reports/testing/YYYY-MM-DD-batch-N.md` (template in `docs/reports/README.md`).
