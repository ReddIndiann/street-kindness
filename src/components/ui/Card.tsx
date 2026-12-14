import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
}

export function Card({
  children,
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-sm transition-all ${interactive ? "cursor-pointer group hover:border-brand hover:shadow-md -translate-y-0.5" : "hover:border-brand hover:shadow-md"} ${className ?? ""}`}
      {...props}
    >
      {children}
    </div>
  );
}
