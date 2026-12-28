"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

export type ThemePreference = "system" | "light" | "dark";

/** Applies a theme preference to <html> and remembers it in this browser. */
export function applyTheme(pref: ThemePreference) {
  try {
    if (pref === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", pref);
  } catch {}
  const dark =
    pref === "dark" || (pref === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

/** Quick light/dark flip in the top bar (this browser only; the profile saves it for every device). */
export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={() =>
        applyTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")
      }
      aria-label="Toggle dark mode"
      className="rounded-control text-ink hover:bg-ground grid size-11 place-items-center"
    >
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
    </button>
  );
}

/** On a new device, applies the theme saved in the profile once. */
export function ThemeSync({ saved }: { saved: ThemePreference }) {
  useEffect(() => {
    try {
      const key = "theme-synced";
      if (localStorage.getItem(key) === saved) return;
      localStorage.setItem(key, saved);
    } catch {}
    applyTheme(saved);
  }, [saved]);
  return null;
}

/** Runs before paint: applies the saved theme and sidebar state, so nothing flashes. */
export const themeScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))d.classList.add("dark");if(localStorage.getItem("sidebar")==="collapsed")d.dataset.sidebar="collapsed"}catch(e){}})()`;
