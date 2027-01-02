import * as React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  helperText?: string;
};

export function Input({
  label,
  error,
  helperText,
  id,
  className,
  ...props
}: Props) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-foreground"
        >
          {label}
          {props.required && <span className="ml-1 text-destructive">*</span>}
        </label>
      )}

      <div
        className={`
          flex h-11 items-center rounded-lg border bg-background
          transition-all duration-200
          hover:border-ring/50
          focus-within:border-ring
          focus-within:ring-2 focus-within:ring-ring/20
          ${
            error
              ? "border-destructive focus-within:border-destructive focus-within:ring-destructive/20"
              : "border-input"
          }
          ${props.disabled ? "cursor-not-allowed opacity-50" : ""}
        `}
      >
        <input
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? `${inputId}-error`
              : helperText
                ? `${inputId}-helper`
                : undefined
          }
          className={`
            h-full w-full flex-1 bg-transparent px-3 text-sm text-foreground
            outline-none placeholder:text-muted-foreground
            disabled:cursor-not-allowed
            ${className ?? ""}
          `}
          {...props}
        />
      </div>

      {error ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="flex items-center gap-1 text-xs font-medium text-destructive"
        >
          {error}
        </p>
      ) : helperText ? (
        <p id={`${inputId}-helper`} className="text-xs text-muted-foreground">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
