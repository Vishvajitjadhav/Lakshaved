"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/features/auth/client";
import { signOutEverywhere } from "../server/actions";

/** Sign out here, or on every device. */
export function SessionActions() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const leave = () => {
    router.push("/sign-in");
    router.refresh();
  };
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          await authClient.signOut();
          leave();
        }}
      >
        Sign out
      </Button>
      <Button
        variant="ghost"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          await signOutEverywhere();
          leave();
        }}
      >
        Sign out on all devices
      </Button>
    </div>
  );
}
