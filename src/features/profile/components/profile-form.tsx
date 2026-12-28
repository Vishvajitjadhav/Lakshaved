"use client";

import { useActionState } from "react";
import { applyTheme } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { THEMES, type ThemePreference } from "../domain/profile";
import { updateProfile, type ActionState } from "../server/actions";

type Props = { name: string; email: string; dailyGoalMinutes: number; theme: ThemePreference };

const THEME_LABEL: Record<ThemePreference, string> = {
  system: "Match my device",
  light: "Light",
  dark: "Dark",
};

/** Name, daily goal and theme. Theme applies instantly and is saved for every device. */
export function ProfileForm({ name, email, dailyGoalMinutes, theme }: Props) {
  const [state, action, pending] = useActionState<ActionState, FormData>(updateProfile, {
    ok: false,
    message: "",
  });
  const err = (f: string) => state.fieldErrors?.[f]?.[0];

  return (
    <form action={action} className="space-y-5">
      <label className="block space-y-1.5">
        <span className="block font-semibold">Name</span>
        <input
          id="name"
          name="name"
          defaultValue={name}
          required
          className="field"
          aria-invalid={!!err("name")}
        />
        {err("name") && <span className="text-wrong-ink text-sm">{err("name")}</span>}
      </label>
      <label className="block space-y-1.5">
        <span className="block font-semibold">Email</span>
        <input id="email" value={email} readOnly disabled className="field opacity-70" />
        <span className="text-muted text-sm">Comes from your Google account.</span>
      </label>
      <label className="block space-y-1.5">
        <span className="block font-semibold">Daily goal (minutes)</span>
        <input
          id="dailyGoalMinutes"
          name="dailyGoalMinutes"
          type="number"
          min={15}
          max={240}
          step={5}
          defaultValue={dailyGoalMinutes}
          className="field max-w-40"
          aria-invalid={!!err("dailyGoalMinutes")}
        />
        {err("dailyGoalMinutes") && (
          <span className="text-wrong-ink text-sm">{err("dailyGoalMinutes")}</span>
        )}
      </label>
      <fieldset className="space-y-2">
        <legend className="font-semibold">Theme</legend>
        <div className="flex flex-wrap gap-2">
          {THEMES.map((t) => (
            <label
              key={t}
              className="rounded-control border-border has-[:checked]:border-primary has-[:checked]:bg-panel flex h-11 cursor-pointer items-center gap-2 border-2 px-4 font-medium"
            >
              <input
                type="radio"
                name="theme"
                value={t}
                defaultChecked={t === theme}
                onChange={() => applyTheme(t)}
                className="accent-[var(--link)]"
              />
              {THEME_LABEL[t]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save profile"}
        </Button>
        {state.message && (
          <p
            role="status"
            className={state.ok ? "text-success-ink font-medium" : "text-wrong-ink font-medium"}
          >
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
