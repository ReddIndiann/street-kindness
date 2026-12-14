import type { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  label?: string;
  heading?: string;
  description?: string;
  className?: string;
}

export function Section({
  children,
  label,
  heading,
  description,
  className,
  ...props
}: SectionProps) {
  return (
    <section {...props} className={`section ${className ?? ""}`}>
      <div className="container">
        {(label || heading || description) && (
          <div className="mb-12 sm:mb-16">
            {label && <p className="section-label">{label}</p>}
            {heading && <h2 className="section-heading">{heading}</h2>}
            {description && <p className="section-description">{description}</p>}
          </div>
        )}
        <div>{children}</div>
      </div>
    </section>
  );
}
