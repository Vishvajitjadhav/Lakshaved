---
name: adr
description: Use when a new technical, product or design decision is made, or a request conflicts with an existing ADR.
---

# ADRs

1. Check `docs/adr/README.md` for an existing decision.
2. Copy `docs/adr/0000-template.md` → next number, kebab-case title. Keep it under ~30 lines.
3. Status `Proposed` until the founder approves; then `Accepted`.
4. Changing a decision: new ADR with "Supersedes ADR-XXXX"; mark the old one "Superseded by".
5. Add a row to `docs/adr/README.md`; update docs it affects (design system, architecture, CLAUDE.md).
