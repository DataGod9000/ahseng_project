"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  modal: "m-auto w-[min(32rem,calc(100%-2rem))] rounded-(--radius-media) bg-ivory",
  drawer: "mt-auto mb-0 mx-0 w-full max-w-none max-h-[85dvh] rounded-t-2xl bg-ivory",
  viewer: "m-auto w-[min(72rem,calc(100%-1.5rem))] max-w-none rounded-(--radius-media) bg-ivory",
};

/** Native modal dialog: focus is trapped and Esc closes without extra code. */
export function Dialog({
  open,
  onClose,
  title,
  variant = "modal",
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  variant?: keyof typeof variants;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      className={cn("shadow-(--shadow-float)", variants[variant])}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-ivory px-5 py-2">
        <p className="text-base font-bold">{title}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-full hover:bg-sage-tint"
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}
