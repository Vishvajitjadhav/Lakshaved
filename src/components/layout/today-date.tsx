"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Renders today's date in the user's own locale and time zone (client-only, so no server/TZ mismatch). */
export function TodayDate() {
  const label = useSyncExternalStore(
    subscribe,
    () =>
      new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }),
    () => "",
  );
  return <p className="text-muted text-sm tracking-wide uppercase">{label || "\u00a0"}</p>;
}
