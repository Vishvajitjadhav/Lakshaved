"use client";

import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/** Friendly error screen for the signed-in area. */
export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Card className="mx-auto max-w-xl space-y-4 md:p-8">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="text-muted">Please try again. If it keeps happening, tell the admin.</p>
      <div className="flex gap-2">
        <Link href="/" className={buttonClass("primary")}>
          Go to dashboard
        </Link>
        <button type="button" onClick={reset} className={buttonClass("outline")}>
          Try again
        </button>
      </div>
    </Card>
  );
}
