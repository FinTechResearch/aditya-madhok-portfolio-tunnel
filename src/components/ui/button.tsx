import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Shadcn-style button variant set, tuned for the tunnel design language.
 */
const buttonVariants = {
  base: "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-mono text-xs tracking-[0.22em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 disabled:pointer-events-none disabled:opacity-50",
  variant: {
    default:
      "border border-cyan/40 bg-cyan/5 text-cyan backdrop-blur-md hover:bg-cyan/15 hover:border-cyan/80 hover:shadow-[0_0_30px_rgba(0,229,255,0.35)]",
    violet:
      "border border-violet/40 bg-violet/5 text-violet backdrop-blur-md hover:bg-violet/15 hover:border-violet/80 hover:shadow-[0_0_30px_rgba(139,123,255,0.35)]",
    ghost: "text-mist/70 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]",
    solid: "bg-white text-black hover:bg-cyan hover:text-black",
  } as const,
  size: {
    default: "h-11 px-7",
    sm: "h-8 px-4 text-[10px]",
    lg: "h-14 px-10 text-sm",
  } as const,
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants.variant;
  size?: keyof typeof buttonVariants.size;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants.base, buttonVariants.variant[variant], buttonVariants.size[size], className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
