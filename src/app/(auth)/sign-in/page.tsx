import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthFrame } from "@/features/auth/components/auth-frame";
import { SignInPanel } from "@/features/auth/components/sign-in-panel";
import { safeNextPath } from "@/features/auth/domain/access";
import { getCurrentUser } from "@/features/auth/server/session";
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
  const params = await searchParams;
  const next = safeNextPath(params.next);
  if (await getCurrentUser()) redirect(next); // a valid session, not just a cookie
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
