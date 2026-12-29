/**
 * Stable kebab-case id for a roadmap topic, used as the question-bank file name and a question's `topic`.
 * "functions and *args/**kwargs" → "functions-and-args-kwargs", "OSI and TCP/IP models" → "osi-and-tcp-ip-models".
 */
export function topicId(topic: string): string {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
