import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/Button";

interface NavbarProps {
  onOpenDonate: () => void;
}

const navLinks = [
  { label: "Our Work", href: "#programs" },
  { label: "Impact", href: "#impact" },
  { label: "Stories", href: "#stories" },
  { label: "Transparency", href: "#transparency" },
  { label: "Volunteer", href: "#volunteer" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenDonate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-md supports-[backdrop-blur]:bg-surface/60"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="Street Kindness Project logo"
            className="h-10 w-10 object-contain"
          />
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-text">
              Street Kindness Project
            </span>
            <span className="block text-[10px] font-medium text-text-muted">
              Accra • Kumasi • Tamale
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-muted transition-colors hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Button variant="ghost" size="sm" onClick={onOpenDonate}>
            Donate
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center p-2 text-text md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-surface px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-sm font-medium text-text hover:text-brand"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenDonate();
              }}
              className="mt-4 w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-hover transition-colors"
            >
              Donate
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
