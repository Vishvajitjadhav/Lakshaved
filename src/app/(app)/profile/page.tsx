import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { requireUser } from "@/features/auth/server/session";
import { AvatarUploader, ProfileForm, SessionActions } from "@/features/profile";

export const metadata = { title: "My profile · Lakshved" };

export default function ProfilePage() {
  return (
    <>
      <PageHeader title="My profile" subtitle="Your photo, name, daily goal and theme." />
      <Suspense fallback={<Card className="h-96 max-w-3xl" />}>
        <ProfileDetails />
      </Suspense>
    </>
  );
}

async function ProfileDetails() {
  const user = await requireUser();
  return (
    <div className="grid max-w-5xl items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-6">
        <Card className="space-y-5 md:p-7">
          <CardTitle>Photo</CardTitle>
          <AvatarUploader name={user.name} image={user.image} />
        </Card>
        <Card className="space-y-5 md:p-7">
          <CardTitle>Details</CardTitle>
          <ProfileForm
            name={user.name}
            email={user.email}
            dailyGoalMinutes={user.dailyGoalMinutes}
            theme={user.theme}
          />
        </Card>
      </div>
      <Card className="space-y-4 md:p-7">
        <CardTitle>Account</CardTitle>
        <p>
          Role:{" "}
          <Chip tone={user.role === "admin" ? "level" : "idle"}>
            {user.role === "admin" ? "Admin" : "Learner"}
          </Chip>
        </p>
        <p className="text-muted text-sm">
          XP, streak and badges arrive with the learning loop (Batch 4).
        </p>
        <SessionActions />
      </Card>
    </div>
  );
}
