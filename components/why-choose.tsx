"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";
import Reveal from "@/components/ui/reveal";
import TiltCard from "@/components/ui/tilt-card";

const STATS = [
  { value: 12, suffix: "k", label: "Happy and Satisfied Travelers" },
  { value: 10, suffix: "yrs", label: "Proven Travel Industry Experience" },
  { value: 50, suffix: "+", label: "Destinations Covered" },
];

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2 3 6.5V11c0 5.2 3.6 9.9 9 11 5.4-1.1 9-5.8 9-11V6.5L12 2Z"
          stroke="#0B0F0D"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Local Expertise",
    text: "Our team knows every destination personally, so you get insider routes and hidden gems, not just a checklist.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="15" rx="2" stroke="#0B0F0D" strokeWidth="1.8" />
        <path d="M3 9.5h18M8 3v4M16 3v4" stroke="#0B0F0D" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    title: "All-in-One Booking",
    text: "Flights, stays, and experiences handled in a single itinerary — no juggling ten different confirmations.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 13a8 8 0 0 1 16 0M4 13v4a2 2 0 0 0 2 2h1v-6H5a1 1 0 0 0-1 1Zm16 0v4a2 2 0 0 1-2 2h-1v-6h2a1 1 0 0 1 1 1Z"
          stroke="#0B0F0D"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "24/7 Support",
    text: "Real people, reachable any time of day if your plans change or you just need a quick answer on the road.",
  },
];

export default function WhyChoose() {
  const statRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== "undefined" && ScrollTrigger) {
        ScrollTrigger.refresh();
      }
    }, 150);

    const observers: IntersectionObserver[] = [];

    statRefs.current.forEach((el, i) => {
      if (!el) return;
      const { value, suffix } = STATS[i];
      let animated = false;

      const animateCount = () => {
        if (animated) return;
        animated = true;
        const counter = { n: 0 };
        gsap.to(counter, {
          n: value,
          duration: 2.0,
          ease: "power2.out",
          onUpdate: () => {
            if (el) {
              el.textContent = `${Math.round(counter.n)}${suffix}`;
            }
          },
        });
      };

      if (typeof window !== "undefined" && "IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            if (entries[0].isIntersecting) {
              animateCount();
              obs.disconnect();
            }
          },
          { threshold: 0.2 }
        );
        obs.observe(el);
        observers.push(obs);
      } else {
        animateCount();
      }
    });

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 40, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          delay: i * 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      clearTimeout(timer);
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <section
      id="why-choose"
      className="relative overflow-hidden bg-white px-6 py-24 md:px-10 md:py-32"
    >
      {/* Decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-accent-green/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(11,15,13,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_20%,transparent_75%)]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center lg:gap-12">
        <Reveal>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-text-primary shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
            Why Movade
          </div>

          <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-balance md:text-4xl lg:text-[3rem]">
            Why Thousands of Travelers Choose{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10 bg-gradient-to-r from-accent-green to-[#7FE000] bg-clip-text text-transparent">
                Movade
              </span>
              <svg
                aria-hidden
                viewBox="0 0 180 18"
                className="absolute -bottom-1 left-0 h-3 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 13C40 4 140 4 178 13"
                  stroke="#B6FF3C"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.55"
                />
              </svg>
            </span>{" "}
            for Their Next Adventure
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-text-muted md:text-base">
            From pristine beaches to cultural hotspots, we make exploring the
            world easier, safer, and more exciting with expert-crafted
            itineraries and round-the-clock support.
          </p>

          <div className="relative mt-11 grid grid-cols-1 gap-6 pt-9 sm:grid-cols-3 sm:gap-6">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/15 to-transparent"
            />
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="group/stat relative rounded-2xl p-3 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:ring-1 hover:ring-accent-green/40"
              >
                {i > 0 && (
                  <span
                    aria-hidden
                    className="absolute -top-3 left-4 h-px w-12 bg-black/10 sm:-left-2 sm:top-4 sm:h-9 sm:w-px"
                  />
                )}
                <p
                  ref={(el) => {
                    statRefs.current[i] = el;
                  }}
                  className="font-display text-3xl font-extrabold tabular-nums text-text-primary transition-colors duration-300 group-hover/stat:text-accent-green md:text-4xl"
                >
                  0{stat.suffix}
                </p>
                <p className="mt-1.5 text-xs font-semibold leading-snug text-text-muted transition-colors duration-300 group-hover/stat:text-text-primary md:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="relative flex flex-col gap-4">
          <div
            aria-hidden
            className="absolute left-[27px] top-6 bottom-6 hidden w-px bg-gradient-to-b from-accent-green/60 via-border-subtle to-transparent sm:block"
          />
          {FEATURES.map((feature, i) => (
            <TiltCard
              key={feature.title}
              max={6}
              className="group relative"
            >
              <div
                ref={(el) => {
                  cardsRef.current[i] = el;
                }}
                className="relative flex items-start gap-5 overflow-hidden rounded-3xl border border-border-subtle bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] transition-all duration-300 group-hover:-translate-y-2 group-hover:scale-[1.01] group-hover:border-accent-green/80 group-hover:shadow-[0_20px_50px_rgba(182,255,60,0.25)]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-6 -top-6 select-none font-display text-7xl font-bold text-black/[0.035] transition-all duration-500 group-hover:scale-110 group-hover:text-accent-green/15"
                >
                  0{i + 1}
                </span>

                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-green/30 to-accent-green/10 ring-1 ring-accent-green/30 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-accent-green group-hover:shadow-[0_8px_20px_rgba(182,255,60,0.4)]">
                  {feature.icon}
                </span>
                <div className="relative z-10">
                  <h3 className="font-display text-lg font-bold text-text-primary transition-colors duration-300 group-hover:text-black">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted transition-colors duration-300 group-hover:text-text-primary/90">
                    {feature.text}
                  </p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
