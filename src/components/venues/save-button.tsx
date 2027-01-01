"use client";

import { Heart } from "lucide-react";
import { useShortlist } from "@/lib/store";
import { cn } from "@/lib/utils";

export function SaveButton({
  slug,
  name,
  variant = "photo",
  className,
}: {
  slug: string;
  name: string;
  variant?: "photo" | "labelled";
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
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full transition-colors duration-200",
        variant === "photo"
          ? "size-11 bg-surface hover:bg-sage-tint"
          : "h-12 border border-line-strong px-5 text-[15px] font-semibold hover:border-ink",
        className,
      )}
    >
      <Heart aria-hidden className={cn("size-5", active && "fill-forest text-forest")} />
      {variant === "labelled" && (active ? "Saved" : "Save")}
    </button>
  );
}
