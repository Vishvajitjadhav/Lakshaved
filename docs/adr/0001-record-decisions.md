# ADR-0001: Record decisions as ADRs; work in planned batches

- Status: Accepted
- Date: 2026-12-28

## Context

This is a product, not a vibe-coded demo. Decisions must survive context switches between two laptops and between AI sessions.

## Decision

- Every significant choice (library, pattern, data shape, visual rule) is an ADR in `docs/adr/`.
- Work happens in batches listed in `docs/plans/000-master-plan.md`; each batch has its own plan file with a status checklist.
- A request that conflicts with an ADR is **not** implemented as-is: Claude explains the conflict and offers compliant options, or drafts a superseding ADR for approval.

## Consequences

Slower first step, far fewer reversals. History of "why" is in git.
