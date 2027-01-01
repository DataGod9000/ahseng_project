import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-700",
  {
    variants: {
      variant: {
        primary: "bg-sage-700 text-white hover:bg-sage-800",
        outline: "border border-stone-400 text-charcoal hover:border-charcoal hover:bg-white",
        light: "bg-ivory text-charcoal hover:bg-white",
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
