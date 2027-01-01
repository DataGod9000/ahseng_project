"use client";

import { useShortlist } from "@/lib/store";
import { cn } from "@/lib/utils";

export function SaveButton({
  slug,
  name,
  className,
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const [saved, setSaved] = useShortlist();
  const active = saved.includes(slug);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`${active ? "Remove" : "Save"} ${name}`}
      onClick={() => setSaved(active ? saved.filter((s) => s !== slug) : [...saved, slug])}
      className={cn(
        "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink-deep transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-focus",
        active && "bg-ink-deep text-white hover:bg-charcoal",
        className,
      )}
    >
      <span aria-hidden className="text-lg leading-none">
        {active ? "♥" : "♡"}
      </span>
      {active ? "Saved" : "Save"}
    </button>
  );
}
