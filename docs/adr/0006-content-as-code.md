# ADR-0006: Roadmaps and questions as versioned YAML

- Status: Accepted
- Date: 2026-12-28

## Context

Roadmaps and MCQs are the product's core content. They need review, history and easy bulk editing, and an admin UI later.

## Decision

- Targets: `content/roadmaps/<id>.yaml`; shared core subjects: `content/core/<id>.yaml` (ADR-0011). Question banks: `content/question-banks/<skill>/<level>-<n>.yaml`.
- Every file is validated by a Zod schema in its feature's `domain/`, enforced by tests in CI.
- Content is referenced by stable ids. Changing a question's meaning → new id (attempt history stays correct).
- The admin UI (Batch 6) writes the same schema; storage may move to the DB then, via a superseding ADR.
- Content loaders are cached (`"use cache"`); content changes ship with a deploy.

## Consequences

Content changes go through git and review. Non-developers need the admin UI to contribute.
