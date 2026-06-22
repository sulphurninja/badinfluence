import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * BAD INFLUENCE Button — sharp, mono, uppercase, decisive.
 * Extends shadcn/ui with brand variants: drop, cult, ghost-venom, sold-out.
 * Radius is 0 by design (brutalist = premium streetwear, see §1.6).
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-mono uppercase tracking-[0.12em] text-xs font-medium rounded-none transition-all duration-[220ms] ease-[var(--ease-out-expo)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        // Primary buy action — VENOM fill, inverts on hover
        drop: "bg-venom text-void hover:bg-bone",
        // Join / membership — bone outline, fills to bone
        cult: "border border-bone text-bone hover:bg-bone hover:text-void",
        // Secondary venom outline
        "ghost-venom": "border border-venom text-venom hover:bg-venom hover:text-void",
        // Neutral default
        default: "bg-secondary text-secondary-foreground hover:bg-smoke",
        // Sold out — dead, non-actionable
        "sold-out": "bg-transparent border border-smoke text-ash line-through cursor-not-allowed",
        // Urgency — SIREN (use sparingly, urgency only)
        siren: "bg-siren text-bone hover:bg-siren/85",
        ghost: "text-bone hover:bg-smoke",
        link: "text-venom underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-9 px-4 text-[11px]",
        lg: "h-14 px-10 text-sm",
        block: "h-14 w-full px-8 text-sm",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: { variant: "drop", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
