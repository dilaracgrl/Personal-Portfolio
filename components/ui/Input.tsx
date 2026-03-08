"use client";

import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label?: string;
  error?: string;
  as?: "input" | "textarea";
}

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  ({ label, error, as = "input", className = "", ...props }, ref) => {
    const base =
      "w-full px-4 py-3 rounded-editorial bg-secondary border border-border text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-shadow min-h-[44px]";

    return (
      <label className="block">
        {label && (
          <span className="block text-sm font-medium text-text-primary mb-1">{label}</span>
        )}
        {as === "textarea" ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            className={`${base} min-h-[120px] resize-y ${className}`}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            className={`${base} ${className}`}
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
        {error && <span className="block text-sm text-red-600 mt-1">{error}</span>}
      </label>
    );
  }
);

Input.displayName = "Input";

export default Input;
