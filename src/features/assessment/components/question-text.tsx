import { splitPrompt } from "../domain/prompt";

/** A question prompt with its code blocks; shared by the admin preview and the test screens. */
export function QuestionText({ prompt }: { prompt: string }) {
  return (
    <div className="space-y-3">
      {splitPrompt(prompt).map((part, i) =>
        part.type === "text" ? (
          <p key={i} className="whitespace-pre-line">
            {part.text}
          </p>
        ) : (
          <pre
            key={i}
            className="bg-panel rounded-control overflow-x-auto p-4 font-mono text-[0.9375rem] leading-relaxed"
          >
            <code data-lang={part.lang || undefined}>{part.code}</code>
          </pre>
        ),
      )}
    </div>
  );
}
