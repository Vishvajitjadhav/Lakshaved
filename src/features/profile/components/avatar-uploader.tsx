"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { avatarProblem } from "../domain/profile";
import { removeAvatar, uploadAvatar, type ActionState } from "../server/actions";

type Picked = { file: File; url: string };

/** Pick a photo, crop it to a circle in a dialog, then upload. The server applies the crop. */
export function AvatarUploader({ name, image }: { name: string; image: string | null }) {
  const [state, upload, pending] = useActionState<ActionState, FormData>(uploadAvatar, {
    ok: false,
    message: "",
  });
  const [picked, setPicked] = useState<Picked | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [localError, setLocalError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!picked) return;
    return () => URL.revokeObjectURL(picked.url);
  }, [picked]);
  useEffect(() => {
    if (state.ok) close();
  }, [state]);

  function onPick(file?: File) {
    setLocalError("");
    if (!file) return;
    const problem = avatarProblem(file);
    if (input.current) input.current.value = ""; // picking the same file again still fires change
    if (problem) return setLocalError(problem);
    setPicked({ file, url: URL.createObjectURL(file) });
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    dialog.current?.showModal();
  }

  function close() {
    dialog.current?.close();
    setPicked(null);
  }

  function save() {
    if (!picked) return;
    const form = new FormData();
    form.set("avatar", picked.file);
    if (area) {
      form.set("cropX", String(area.x));
      form.set("cropY", String(area.y));
      form.set("cropWidth", String(area.width));
      form.set("cropHeight", String(area.height));
    }
    startTransition(() => upload(form));
  }

  const message = localError || (!picked ? state.message : "");
  const ok = !localError && state.ok;

  return (
    <div className="flex flex-wrap items-center gap-5">
      <Avatar name={name} image={image} size={96} />
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <label className="rounded-control border-primary hover:bg-panel inline-flex h-11 cursor-pointer items-center border-2 px-5 font-semibold focus-within:outline-2 focus-within:outline-[var(--ring)]">
            {image ? "Change photo" : "Choose photo"}
            <input
              ref={input}
              id="avatar"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(e) => onPick(e.target.files?.[0])}
            />
          </label>
          {image && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => startTransition(() => void removeAvatar())}
            >
              Remove
            </Button>
          )}
        </div>
        <p className="text-muted text-sm">JPG, PNG or WebP, up to 5 MB. You can crop it next.</p>
        {message && (
          <p
            role="status"
            className={ok ? "text-success-ink font-medium" : "text-wrong-ink font-medium"}
          >
            {message}
          </p>
        )}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="crop-title"
        onClose={() => setPicked(null)}
        className="bg-surface text-ink rounded-card m-auto w-[min(92vw,30rem)] p-0 backdrop:bg-black/50"
      >
        <div className="space-y-4 p-5 md:p-6">
          <h2 id="crop-title" className="text-2xl font-semibold">
            Crop your photo
          </h2>
          <div className="bg-panel relative aspect-square w-full overflow-hidden rounded-xl">
            {picked && (
              <Cropper
                image={picked.url}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, pixels) => setArea(pixels)}
              />
            )}
          </div>
          <label className="flex items-center gap-3">
            <span className="text-sm font-semibold">Zoom</span>
            <input
              id="avatar-zoom"
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="flex-1 accent-[var(--brand)]"
            />
          </label>
          <p className="text-muted text-sm">
            Drag to move. Pinch, scroll or use the slider to zoom.
          </p>
          {state.message && !state.ok && (
            <p className="text-wrong-ink font-medium">{state.message}</p>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={close} disabled={pending}>
              Cancel
            </Button>
            <Button type="button" onClick={save} disabled={pending || !area}>
              {pending ? "Saving…" : "Save photo"}
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
