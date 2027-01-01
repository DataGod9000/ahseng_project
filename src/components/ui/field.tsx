"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const controlClass =
  "h-12 w-full rounded-(--radius-control) border border-line-strong bg-surface px-3.5 text-base text-ink placeholder:text-muted aria-invalid:border-error";

type Shell = { label: string; error?: string; className?: string };

function Wrap({
  id,
  label,
  error,
  className,
  children,
}: Shell & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}

const describe = (id: string, error?: string) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

export function Input({ label, error, className, ...props }: Shell & ComponentProps<"input">) {
  const id = useId();
  return (
    <Wrap id={id} label={label} error={error} className={className}>
      <input {...props} {...describe(id, error)} className={controlClass} />
    </Wrap>
  );
}

export function Select({ label, error, className, ...props }: Shell & ComponentProps<"select">) {
  const id = useId();
  return (
    <Wrap id={id} label={label} error={error} className={className}>
      <select {...props} {...describe(id, error)} className={controlClass} />
    </Wrap>
  );
}

export function Textarea({
  label,
  error,
  className,
  ...props
}: Shell & ComponentProps<"textarea">) {
  const id = useId();
  return (
    <Wrap id={id} label={label} error={error} className={className}>
      <textarea {...props} {...describe(id, error)} className={cn(controlClass, "h-auto py-3")} />
    </Wrap>
  );
}
