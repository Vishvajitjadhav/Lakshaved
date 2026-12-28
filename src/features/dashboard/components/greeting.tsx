"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function partOfDay(hour: number) {
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}

/** "Good evening, Name" using the user's local clock (client-only to avoid server time-zone mismatch). */
export function Greeting({ firstName }: { firstName: string }) {
  const part = useSyncExternalStore(
    subscribe,
    () => partOfDay(new Date().getHours()),
    () => null,
  );
  return (
    <h1 className="text-4xl font-semibold md:text-[2.75rem]">
      {part ? `Good ${part}` : "Hello"}
      {firstName ? `, ${firstName}` : ""}
    </h1>
  );
}
