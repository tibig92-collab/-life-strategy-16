import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 text-[14px] font-semibold tracking-[-0.01em] transition-[transform,box-shadow,background-color,border-color,color,opacity] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/35 disabled:pointer-events-none disabled:opacity-45 active:scale-[0.985]",
  {
    variants: {
      variant: {
        default:
          "bg-foreground text-background shadow-[0_10px_30px_-12px_rgba(16,24,40,0.5)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-12px_rgba(16,24,40,0.55)]",
        secondary:
          "border border-border bg-card text-foreground shadow-sm hover:-translate-y-0.5 hover:bg-muted",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        accent:
          "bg-primary text-primary-foreground shadow-[0_12px_28px_-12px_rgba(80,86,230,0.75)] hover:-translate-y-0.5 hover:bg-primary/92",
      },
      size: {
        default: "h-12",
        sm: "h-11 rounded-xl px-4 text-[13px]",
        lg: "h-14 rounded-2xl px-7 text-[15px]",
        icon: "size-11 shrink-0 rounded-2xl p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
