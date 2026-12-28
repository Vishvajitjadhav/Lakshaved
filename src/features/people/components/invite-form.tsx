"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { addInvite, type PeopleState } from "../server/actions";

export function InviteForm() {
  const [state, action, pending] = useActionState<PeopleState, FormData>(addInvite, {
    ok: false,
    message: "",
  });
  return (
    <form action={action} className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <label className="min-w-56 flex-1">
          <span className="sr-only">Email to invite</span>
          <input
            id="invite-email"
            name="email"
            type="email"
            required
            placeholder="friend@gmail.com"
            className="field"
          />
        </label>
        <Button type="submit" disabled={pending}>
          {pending ? "Inviting…" : "Invite"}
        </Button>
      </div>
      {state.message && (
        <p
          role="status"
          className={state.ok ? "text-success-ink font-medium" : "text-wrong-ink font-medium"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
