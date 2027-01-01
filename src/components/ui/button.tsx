import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:bg-disabled disabled:text-ink",
  {
    variants: {
      variant: {
        primary: "bg-forest text-white hover:bg-forest-hover",
        secondary: "border border-line-strong text-ink hover:border-ink hover:bg-surface",
        text: "text-forest underline hover:text-forest-hover",
        light: "bg-surface text-ink hover:bg-sage-tint",
      },
      size: { default: "h-12 px-6", small: "h-11 px-4", bare: "min-h-11 px-0" },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type Props = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: Props) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
