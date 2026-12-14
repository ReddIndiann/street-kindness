import { Mail, MapPin, Phone } from "lucide-react";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer id="contact" className="bg-[#141414] text-stone-300">
      <div className="container py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="Street Kindness Project logo"
                className="h-10 w-10 rounded-sm bg-white p-0.5 object-contain"
              />
              <span className="font-display text-lg font-bold text-white">
                Street Kindness Project
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              Restoring dignity, nourishment, and opportunity to unhoused
              neighbors and street-connected youth across Ghana.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
              Contact &amp; Headquarters
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#F5B727]" />
                <span>Oxford Street, Osu, Accra, Ghana</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F5B727]" />
                <span>+233 24 000 0000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F5B727]" />
                <span>hello@streetkindness.org.gh</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Our Mission", href: "#mission" },
                { label: "Programs", href: "#programs" },
                { label: "Impact Report", href: "#impact" },
                { label: "Volunteer", href: "#volunteer" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-stone-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-stone-800 pt-8 text-center text-xs text-stone-500">
          © {currentYear} Street Kindness Ghana. Registered Non-Profit Organization.
        </div>
      </div>
    </footer>
  );
}
