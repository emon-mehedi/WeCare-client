import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-control text-sm font-semibold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-settle outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_1px_2px_oklch(0.2_0.02_165/0.12),0_8px_20px_-10px_color-mix(in_oklch,var(--color-primary)_55%,transparent)] hover:bg-brand-700 hover:shadow-[0_1px_2px_oklch(0.2_0.02_165/0.12),0_12px_28px_-10px_color-mix(in_oklch,var(--color-primary)_60%,transparent)]",
        destructive:
          "bg-destructive text-white shadow-sm hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60",
        outline:
          "border border-border/90 bg-card/80 text-foreground shadow-[0_1px_2px_oklch(0.2_0.02_165/0.04)] hover:border-brand-300 hover:bg-brand-50/70 hover:text-brand-900",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-brand-100/80",
        ghost:
          "text-foreground hover:bg-brand-50/80 hover:text-brand-900",
        link: "text-brand-800 underline-offset-4 hover:text-clay-700 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-10 gap-1.5 rounded-control px-4 text-[13px]",
        lg: "h-12 rounded-control px-7",
        icon: "size-11",
        "icon-sm": "size-10 rounded-control",
        "icon-lg": "size-12 rounded-control",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
