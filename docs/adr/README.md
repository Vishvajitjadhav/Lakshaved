# Architecture Decision Records

Short, numbered, immutable. To change a decision, add a new ADR that **supersedes** the old one.
Template: [0000-template.md](0000-template.md). Skill: `.claude/skills/adr`.

| #                                                   | Decision                                                                  | Status   |
| --------------------------------------------------- | ------------------------------------------------------------------------- | -------- |
| [0001](0001-record-decisions.md)                    | Record decisions as ADRs; plans per batch                                 | Accepted |
| [0002](0002-tech-stack.md)                          | Tech stack                                                                | Accepted |
| [0003](0003-feature-module-architecture.md)         | Feature-module architecture                                               | Accepted |     | [0004](0004-design-system.md)  | Design system and theming (interim)               | Superseded by 0010 |     | [0005](0005-testing-strategy.md)                | Testing strategy and rules                                       | Accepted                                     |
| [0006](0006-content-as-code.md)                     | Roadmaps and questions as versioned YAML                                  | Accepted |
| [0007](0007-byok-llm.md)                            | Bring-your-own-key LLM integration                                        | Accepted |
| [0008](0008-reproducible-dev-environment.md)        | Reproducible dev environment (Docker, devcontainer)                       | Accepted |     | [0009](0009-code-quality.md)   | Code quality and reuse rules                      | Accepted           |     | [0010](0010-founder-ui-design.md)               | Adopt the founder's Lakshved UI design                           | Accepted; colour + layout superseded by 0014 |     | [0011](0011-core-subjects-for-every-role.md) | Core subjects (DSA + CS fundamentals) shared by every target | Accepted |
| [0012](0012-hosting-database-storage.md)            | Hosting (Vercel), database (Neon/Postgres, Prisma 7), file storage (Blob) | Accepted |     | [0013](0013-auth-and-roles.md) | Sign-in (Google, invite-only), sessions and roles | Accepted           |     | [0014](0014-terracotta-and-continuous-shell.md) | Terracotta accent, continuous top bar, collapsible white sidebar | Accepted                                     |
| [0015](0015-levels-emerging-proficient-advanced.md) | Levels are Emerging, Proficient, Advanced                                 | Accepted |
