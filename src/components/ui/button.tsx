import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
  {
    variants: {
      variant: {
        primary: "bg-black text-white hover:bg-charcoal",
        // Cobalt is reserved for the purchase-like action: enquiring.
        buy: "bg-cobalt text-white hover:bg-cobalt-deep",
        outline: "border-2 border-ink-deep/15 text-ink-deep hover:border-ink-deep",
        light: "bg-white text-ink-deep hover:bg-soft",
        ghostLight: "border-2 border-white text-white hover:bg-white/15",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Props = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, asChild, ...props }: Props) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant }), className)} {...props} />;
}
