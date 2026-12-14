import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/Button";

interface HeroProps {
  onOpenDonate: () => void;
}

const slides = [
  {
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80",
    alt: "Smiling children in community outreach",
  },
  {
    url: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1600&q=80",
    alt: "Volunteers preparing and sharing food packages",
  },
  {
    url: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=80",
    alt: "Community support and youth empowerment",
  },
];

export function Hero({ onOpenDonate }: HeroProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="mission"
      className="relative overflow-hidden border-b border-border bg-[#141414] text-white"
    >
      {/* Full-bleed background carousel */}
      {slides.map((slide, idx) => (
        <img
          key={slide.url}
          src={slide.url}
          alt={slide.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            idx === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Gradient vignette for depth and crisp text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/55 to-black/45" />

      <div className="container relative z-10 py-16 text-center sm:py-28">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl lg:text-[4rem]">
            Restoring dignity on the{" "}
            <span className="underline underline-offset-4 decoration-[#F5B727]">
              streets of Ghana
            </span>
            .
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
            Street Kindness Project is a community-led NGO standing beside
            unhoused neighbors, street-connected youth, and{" "}
            <em className="font-medium text-white">kayayei</em> head porters
            across Accra, Kumasi, and Tamale.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" onClick={onOpenDonate}>
              Support Our Outreach <ArrowUpRight className="h-4 w-4" />
            </Button>
            <a
              href="#volunteer"
              className="inline-flex items-center border border-white/70 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#141414]"
            >
              Volunteer With Us
            </a>
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.url}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-2 cursor-pointer transition-all ${
                idx === active
                  ? "w-6 bg-[#F5B727]"
                  : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
