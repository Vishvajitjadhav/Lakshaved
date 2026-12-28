"use client";

import { useActionState, useRef, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { avatarProblem } from "../domain/profile";
import { removeAvatar, uploadAvatar, type ActionState } from "../server/actions";

/** Photo picker with a live preview. The server resizes to 256×256 WebP before saving. */
export function AvatarUploader({ name, image }: { name: string; image: string | null }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(uploadAvatar, {
    ok: false,
    message: "",
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [localError, setLocalError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  function onPick(file?: File) {
    setLocalError("");
    if (!file) return setPreview(null);
    const problem = avatarProblem(file);
    if (problem) {
      setLocalError(problem);
      setPreview(null);
      if (input.current) input.current.value = "";
      return;
    }
    setPreview(URL.createObjectURL(file));
  }

  const message = localError || state.message;
  const ok = !localError && state.ok;

  return (
    <form action={action} className="flex flex-wrap items-center gap-5">
      <Avatar name={name} image={preview ?? image} size={96} />
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <label className="rounded-control border-primary hover:bg-panel inline-flex h-11 cursor-pointer items-center border-2 px-5 font-semibold">
            Choose photo
            <input
              ref={input}
              id="avatar"
              name="avatar"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(e) => onPick(e.target.files?.[0])}
            />
          </label>
          <Button type="submit" disabled={!preview || pending}>
            {pending ? "Uploading…" : "Save photo"}
          </Button>
          {image && !preview && (
            <Button type="button" variant="ghost" onClick={async () => void (await removeAvatar())}>
              Remove
            </Button>
          )}
        </div>
        <p className="text-muted text-sm">JPG, PNG or WebP, up to 5 MB. We crop it to a square.</p>
        {message && (
          <p
            role="status"
            className={ok ? "text-success-ink font-medium" : "text-wrong-ink font-medium"}
          >
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
