import { Avatar } from "@/components/ui/avatar";
import { buttonClass } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { changeRole, removeInvite } from "../server/actions";
import { getPeople } from "../server/queries";
import { InviteForm } from "./invite-form";

/** Admin: invite people and set roles (ADR-0013). */
export async function PeoplePanel() {
  const { adminId, users, invites } = await getPeople();
  return (
    <div className="grid items-start gap-6 xl:grid-cols-2">
      <Card className="space-y-5 md:p-7">
        <CardTitle>Invite people</CardTitle>
        <p className="text-muted">Only invited emails can create an account.</p>
        <InviteForm />
        <ul className="divide-border divide-y">
          {invites.length === 0 && <li className="text-muted py-3">No pending invites.</li>}
          {invites.map((i) => (
            <li key={i.id} className="flex items-center justify-between gap-3 py-3">
              <span className="truncate">{i.email}</span>
              <form action={removeInvite}>
                <input type="hidden" name="id" value={i.id} />
                <button type="submit" className={buttonClass("ghost", "h-9 px-3 text-sm")}>
                  Remove
                </button>
              </form>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="space-y-5 md:p-7">
        <CardTitle>People</CardTitle>
        <ul className="divide-border divide-y">
          {users.map((u) => (
            <li key={u.id} className="flex flex-wrap items-center gap-3 py-3">
              <Avatar name={u.name} image={u.image} size={40} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{u.name}</p>
                <p className="text-muted truncate text-sm">{u.email}</p>
              </div>
              <form action={changeRole} className="flex items-center gap-2">
                <input type="hidden" name="userId" value={u.id} />
                <label className="sr-only" htmlFor={`role-${u.id}`}>
                  Role for {u.name}
                </label>
                <select
                  id={`role-${u.id}`}
                  name="role"
                  defaultValue={u.role}
                  disabled={u.id === adminId}
                  className="field h-10 min-h-0 w-auto py-1"
                >
                  <option value="learner">Learner</option>
                  <option value="admin">Admin</option>
                </select>
                {u.id !== adminId && (
                  <button type="submit" className={buttonClass("outline", "h-10 px-3 text-sm")}>
                    Save
                  </button>
                )}
              </form>
            </li>
          ))}
        </ul>
        <p className="text-muted text-sm">
          You can’t change your own role, so the app always keeps an admin.
        </p>
      </Card>
    </div>
  );
}
