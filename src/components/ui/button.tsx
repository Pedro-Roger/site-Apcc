"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  asChild?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", asChild = false, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

    const variants: Record<ButtonProps["variant"], string> = {
      primary:
        "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5 hover:bg-emerald-600 focus-visible:outline-emerald-500",
      secondary:
        "bg-slate-900 text-white hover:bg-slate-800 focus-visible:outline-slate-900",
      ghost:
        "border border-white/30 text-white hover:bg-white/10 focus-visible:outline-white",
    };

    const Component = asChild ? Slot : "button";

    return <Component ref={ref} className={cn(base, variants[variant], className)} {...props} />;
  },
);

Button.displayName = "Button";

