import React from "react";
import { cn } from "../../utils/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  fullWidth?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      label,
      error,
      helperText,
      required = false,
      fullWidth = false,
      ...props
    },
    ref
  ) => {
    const inputId = React.useId();
    const hasError = !!error;

    const inputClasses = cn(
      "block w-full px-3 py-2 border rounded-md shadow-sm transition-colors duration-200",
      "focus:outline-none focus:ring-2 focus:ring-offset-0",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      {
        "border-form-input-border-focus focus:border-form-input-border-focus focus:ring-primary":
          !hasError,
        "border-form-input-border-error focus:border-form-input-border-error focus:ring-error":
          hasError,
        "w-full": fullWidth,
      },
      "bg-form-input-bg text-form-input-text placeholder-form-input-placeholder",
      className
    );

    return (
      <div className={cn("space-y-1", { "w-full": fullWidth })}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-form-label-text"
          >
            {label}
            {required && (
              <span className="text-form-label-required ml-1">*</span>
            )}
          </label>
        )}
        <input
          id={inputId}
          type={type}
          className={inputClasses}
          ref={ref}
          {...props}
        />
        {error && <p className="text-sm text-error">{error}</p>}
        {helperText && !error && (
          <p className="text-sm text-neutral-text-muted">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
