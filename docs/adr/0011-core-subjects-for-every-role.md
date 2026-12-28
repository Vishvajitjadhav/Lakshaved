# ADR-0011: Core subjects shared by every target

- Status: Accepted
- Date: 2026-12-28

## Context

The founder targets product-based companies with good packages. They test DSA and CS fundamentals in every role (AI, backend, SDE), so these must not be copied into each target or left optional.

## Decision

- `content/core/core.yaml` holds the **core**: DSA, and CS fundamentals as four separate subjects: **Operating systems, Computer networks, SQL and DBMS, OOPs and SOLID**.
- A target lists `includes: [core]`; the loader (`mergeRoadmap`) puts core groups first, marked `core: true`. Ids must be unique across the merge (checked in CI).
- Core is **mandatory**: every target includes it, and the Subjects screen shows it first as "Core for every role".
- Targets add only role-specific subjects (AI engineer: Python, building software, AI engineering).
- The design's merged "OS and networks" row is not used: separate subjects keep papers focused.

## Consequences

One place to improve DSA/CS content for all targets. A future target (e.g. backend SDE, Infosys SP) is a short file. Progress on core subjects carries across targets.
