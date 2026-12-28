import { cn } from "@/lib/cn";
import { initials } from "@/lib/initials";

type AvatarProps = { name: string; image?: string | null; size?: number; className?: string };

/** Round photo, or the person's initials on graphite when there is no photo. */
export function Avatar({ name, image, size = 48, className }: AvatarProps) {
  const text = initials(name);
  return image ? (
    // eslint-disable-next-line @next/next/no-img-element -- avatars come from Blob or local uploads
    <img
      src={image}
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0 rounded-full object-cover", className)}
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      aria-hidden
      className={cn(
        "bg-primary text-primary-ink font-display grid shrink-0 place-items-center rounded-full font-semibold",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {text}
    </span>
  );
}
