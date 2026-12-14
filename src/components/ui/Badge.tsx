import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "brand" | "muted" | "success" | "accent";
}

export function Badge({
  children,
  variant = "muted",
  className,
  ...props
}: BadgeProps) {
  const variants: Record<string, string> = {
    brand: "border-brand text-brand bg-brand-light",
    muted: "border-border text-text-muted",
    success: "border-success text-success bg-success-light",
    accent: "border-accent text-accent bg-accent-light",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold transition-colors ${variants[variant]} ${className ?? ""}`}
      {...props}
    >
      {children}
    </span>
  );
}
