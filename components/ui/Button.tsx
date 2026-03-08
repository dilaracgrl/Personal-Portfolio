"use client";

import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", children, className = "", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-editorial font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none min-h-[44px] hover:scale-[1.02] active:scale-[0.98]";

    const variants = {
      primary: "bg-accent text-text-on-accent hover:bg-accent-dark shadow-soft",
      secondary: "bg-secondary text-text-primary hover:bg-border border border-border",
      ghost: "text-text-primary hover:bg-secondary",
    };

    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
