"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS = [
  { text: "Architecture", accent: false },
  { text: "should", accent: false },
  { text: "never", accent: false },
  { text: "compete", accent: false },
  { text: "with", accent: false },
  { text: "the", accent: false },
  { text: "glen.", accent: false },
  { text: "It", accent: false },
  { text: "should", accent: false },
  { text: "frame", accent: false },
  { text: "the", accent: false },
  { text: "fading", accent: true },
  { text: "hour,", accent: true },
  { text: "hold", accent: false },
  { text: "the", accent: false },
  { text: "quiet", accent: false },
  { text: "warmth", accent: false },
  { text: "of", accent: false },
  { text: "fire", accent: false },
  { text: "and", accent: false },
  { text: "stone,", accent: false },
  { text: "and", accent: false },
  { text: "recede", accent: false },
  { text: "until", accent: false },
  { text: "only", accent: false },
  { text: "the", accent: false },
  { text: "landscape", accent: true },
  { text: "remains.", accent: false },
] as const;

export default function StudioStatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const [pillarsVisible, setPillarsVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hl-stmt-word",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    // Safe IntersectionObserver entrance for pillars (never gets stuck at opacity 0)
    const pEl = pillarsRef.current;
    let observer: IntersectionObserver | null = null;
    if (pEl) {
      const r = pEl.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.95) {
        setPillarsVisible(false);
      }
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setPillarsVisible(true);
            observer?.disconnect();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(pEl);
    }

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="statement"
      ref={sectionRef}
      aria-label="HALFlight Architectural Statement"
      className="relative z-20 w-full bg-[#f6f4ef] px-6 py-32 text-[#141414] shadow-[0_-32px_90px_rgba(0,0,0,0.35)] sm:px-10 sm:py-44 lg:px-14"
    >
      <div className="mx-auto max-w-[1260px]">
        <p className="mb-10 flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] text-[#141414]/55 uppercase">
          <span className="text-[#b84a39]">+</span>
          <span>A Study in Quiet Architecture</span>
        </p>

        <p className="font-display text-[clamp(2rem,4.6vw,4.35rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#141414]">
          {STATEMENT_WORDS.map((word, idx) => (
            <span
              key={idx}
              className={`hl-stmt-word mr-[0.26em] inline-block ${
                word.accent
                  ? "font-serif-accent italic font-normal text-[#b84a39]"
                  : ""
              }`}
            >
              {word.text}
            </span>
          ))}
        </p>

        {/* Three Quiet Architectural Pillars */}
        <div
          ref={pillarsRef}
          className="mt-16 grid grid-cols-1 gap-8 border-t border-[#141414]/12 pt-10 sm:grid-cols-3"
        >
          {[
            {
              label: "01 — Topography",
              text: "Anchored into ridge, rock, and prevailing highland wind.",
            },
            {
              label: "02 — Material Honesty",
              text: "Charred oak, dry-laid whinstone, and natural lime plaster.",
            },
            {
              label: "03 — The Halflight Hour",
              text: "Tuned for the quiet luminance between dusk and firelight.",
            },
          ].map((pillar, idx) => (
            <div
              key={pillar.label}
              style={{
                transitionDelay: pillarsVisible ? `${idx * 90}ms` : "0ms",
              }}
              className={`transition-all duration-700 ${
                pillarsVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              <p className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#b84a39] uppercase">
                {pillar.label}
              </p>
              <p className="mt-2.5 text-sm font-light leading-relaxed text-[#141414]/72">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
