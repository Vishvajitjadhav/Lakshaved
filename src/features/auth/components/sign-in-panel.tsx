"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient } from "../client";

type Props = { googleEnabled: boolean; devLoginEnabled: boolean; next: string; error?: string };

const ERRORS: Record<string, string> = {
  not_invited: "This email isn’t on the invite list yet. Ask the admin to invite you.",
  default: "Sign-in didn’t work. Please try again.",
};

/** Google button, plus an email/password form for local testing when ALLOW_DEV_LOGIN is on. */
export function SignInPanel({ googleEnabled, devLoginEnabled, next, error }: Props) {
  const router = useRouter();
  const [message, setMessage] = useState(error ? (ERRORS[error] ?? ERRORS.default) : "");
  const [busy, setBusy] = useState(false);

  async function google() {
    setBusy(true);
    await authClient.signIn.social({
      provider: "google",
      callbackURL: next,
      errorCallbackURL: "/sign-in",
    });
    setBusy(false);
  }

  async function devLogin(form: FormData) {
    setBusy(true);
    setMessage("");
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    let { error: err } = await authClient.signIn.email({ email, password });
    if (err?.status === 401) {
      ({ error: err } = await authClient.signUp.email({
        email,
        password,
        name: email.split("@")[0] ?? "Learner",
      }));
    }
    setBusy(false);
    if (err) {
      setMessage(
        err.message === "not_invited" ? ERRORS.not_invited! : (err.message ?? ERRORS.default!),
      );
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="text-3xl font-semibold">Sign in</h2>
        <p className="text-muted">Lakshved is invite-only for now.</p>
      </div>

      {message && (
        <p role="alert" className="bg-hint text-wrong-ink rounded-control px-4 py-3 font-medium">
          {message}
        </p>
      )}

      <Button className="w-full" onClick={google} disabled={!googleEnabled || busy}>
        <GoogleMark /> Continue with Google
      </Button>
      {!googleEnabled && (
        <p className="text-muted text-sm">
          Google sign-in needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env (see README).
        </p>
      )}

      {devLoginEnabled && (
        <form action={devLogin} className="border-border space-y-3 border-t pt-6">
          <p className="text-sm font-semibold">Local test sign-in (development only)</p>
          <label className="block space-y-1">
            <span className="block text-sm font-medium">Email</span>
            <input name="email" type="email" required autoComplete="email" className="field" />
          </label>
          <label className="block space-y-1">
            <span className="block text-sm font-medium">Password</span>
            <input
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="current-password"
              className="field"
            />
          </label>
          <Button type="submit" variant="outline" className="w-full" disabled={busy}>
            Sign in or create test account
          </Button>
        </form>
      )}
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24z"
      />
      <path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.8l4-3z" />
      <path
        fill="#EA4335"
        d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"
      />
    </svg>
  );
}
