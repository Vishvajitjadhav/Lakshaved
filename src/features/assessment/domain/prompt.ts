export type PromptPart =
  { type: "text"; text: string } | { type: "code"; lang: string; code: string };

const FENCE = /```([\w+-]*)\n([\s\S]*?)```/g;

/** Splits a question prompt into plain text and fenced code blocks (```python … ```). Pure. */
export function splitPrompt(prompt: string): PromptPart[] {
  const parts: PromptPart[] = [];
  let last = 0;
  for (const m of prompt.matchAll(FENCE)) {
    const text = prompt.slice(last, m.index).trim();
    if (text) parts.push({ type: "text", text });
    parts.push({ type: "code", lang: m[1] ?? "", code: (m[2] ?? "").replace(/\n$/, "") });
    last = m.index + m[0].length;
  }
  const rest = prompt.slice(last).trim();
  if (rest) parts.push({ type: "text", text: rest });
  return parts;
}
