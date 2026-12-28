/** Initials for avatar placeholders: "Vishvajit Jadhav" → "VJ", "asha" → "A", "" → "?". */
export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (
    ((parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "")).toUpperCase() ||
    "?"
  );
}
