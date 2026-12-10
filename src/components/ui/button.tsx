/* eslint-disable react-refresh/only-export-components */
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold ring-offset-background transition-all duration-300 ease-spring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 bg-[length:200%_auto] text-slate-950 font-bold shadow-[0_4px_20px_rgba(56,189,248,0.25)] hover:shadow-[0_8px_30px_rgba(56,189,248,0.4)] hover:-translate-y-0.5 hover:bg-[position:right_center]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm hover:shadow-lg hover:shadow-destructive/30 hover:-translate-y-0.5",
        outline:
          "border border-white/15 bg-white/[0.04] backdrop-blur-md text-slate-100 hover:text-white hover:bg-white/[0.1] hover:border-white/35 shadow-sm hover:shadow-lg hover:shadow-black/40 hover:-translate-y-0.5",
        secondary:
          "bg-white/[0.07] text-white border border-white/10 hover:bg-white/[0.14] hover:border-sky-400/40 shadow-sm hover:shadow-md hover:-translate-y-0.5",
        ghost:
          "text-slate-300 hover:text-white hover:bg-white/10 active:bg-white/15",
        link:
          "text-sky-400 underline-offset-4 hover:underline hover:text-sky-300",
        glow:
          "bg-sky-400 text-slate-950 font-black shadow-[0_0_25px_rgba(56,189,248,0.5)] hover:shadow-[0_0_35px_rgba(56,189,248,0.7)] hover:-translate-y-0.5",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8.5 rounded-lg px-3.5 text-xs",
        lg: "h-12 rounded-2xl px-7 text-base font-bold",
        xl: "h-14 rounded-full px-9 text-base font-extrabold tracking-wide",
        icon: "h-10 w-10 rounded-xl",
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

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };


