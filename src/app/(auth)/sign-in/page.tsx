import { connection } from "next/server";
import { Suspense } from "react";
import { AuthFrame } from "@/features/auth/components/auth-frame";
import { SignInPanel } from "@/features/auth/components/sign-in-panel";
import { devLoginEnabled, googleEnabled } from "@/lib/env";

export const metadata = { title: "Sign in · Lakshved" };

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <AuthFrame>
      <Suspense>
        <Panel searchParams={searchParams} />
      </Suspense>
    </AuthFrame>
  );
}

async function Panel({ searchParams }: Pick<PageProps<"/sign-in">, "searchParams">) {
  await connection(); // env flags are read at request time
  const params = await searchParams;
  const next = typeof params.next === "string" && params.next.startsWith("/") ? params.next : "/";
  const error = typeof params.error === "string" ? params.error.toLowerCase() : undefined;
  return (
    <SignInPanel
      googleEnabled={googleEnabled}
      devLoginEnabled={devLoginEnabled}
      next={next}
      error={error}
    />
  );
}
