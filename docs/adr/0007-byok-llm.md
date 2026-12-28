# ADR-0007: Bring-your-own-key LLM integration

- Status: Accepted
- Date: 2026-12-28

## Context

Interview Prep (from the founder's earlier "AI Interview Pilot") needs an LLM. Paying for every user's tokens is not viable at this stage.

## Decision

- Users paste their own key (Groq, Gemini, or OpenAI-compatible base URL + key) in Settings.
- Keys are encrypted at rest with AES-256-GCM using `BYOK_ENCRYPTION_KEY`; only the last 4 chars are ever shown; decrypted only server-side per request.
- All LLM calls go through one module `src/lib/llm` (Vercel AI SDK). Features never call providers directly.
- Prompts are versioned files in the feature (`prompts/`), outputs are structured JSON validated by Zod.
- Without web search, company facts, likely questions and salary ranges are **labelled as AI estimates**. Adding a search API (e.g. Tavily) needs its own ADR.

## Consequences

Zero LLM cost for us; slightly more setup per user. Encryption key rotation must be planned before public launch.
