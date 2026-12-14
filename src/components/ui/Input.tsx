import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  className,
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-text-muted">
          {label}
        </label>
      )}
      <input
        className={`block w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand transition-colors ${error ? "border-red-500" : ""} ${className ?? ""}`}
        {...props}
      />
      {error && <p className="text-[11px] font-medium text-red-600">{error}</p>}
    </div>
  );
}
