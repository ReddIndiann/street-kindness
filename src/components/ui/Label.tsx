import type { HTMLAttributes } from "react";

interface LabelProps extends HTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}

export function Label({ children, className, ...props }: LabelProps) {
  return (
    <label
      className={`block text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5 ${className ?? ""}`}
      {...props}
    >
      {children}
    </label>
  );
}
