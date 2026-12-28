import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { AuthFrame } from "@/features/auth/components/auth-frame";

export const metadata = { title: "Not invited yet · Lakshved" };

export default function NotInvitedPage() {
  return (
    <AuthFrame>
      <h2 className="text-3xl font-semibold">Not invited yet</h2>
      <p className="text-muted">
        Lakshved is invite-only for now. Ask the admin to add your email, then sign in again.
      </p>
      <Link href="/sign-in" className={buttonClass("primary", "w-full")}>
        Back to sign in
      </Link>
    </AuthFrame>
  );
}
