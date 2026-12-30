"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROW_ONE = [
  "TIMBER",
  "STONE",
  "LIGHT",
  "SILENCE",
  "HIGHLANDS",
  "ARCHITECTURE",
];

const ROW_TWO = [
  "CURATED",
  "LIVED",
  "COMPOSED",
  "TIMELESS",
  "EDINBURGH",
];

export default function ManifestoRibbon() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (row1Ref.current) {
        gsap.fromTo(
          row1Ref.current,
          { xPercent: 0 },
          {
            xPercent: -24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      if (row2Ref.current) {
        gsap.fromTo(
          row2Ref.current,
          { xPercent: -22 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const repeatedOne = [...ROW_ONE, ...ROW_ONE];
  const repeatedTwo = [...ROW_TWO, ...ROW_TWO];

  return (
    <section
      ref={sectionRef}
      aria-label="HALFlight Architectural Manifesto"
      className="relative w-full select-none overflow-hidden border-y border-[#f4f1ea]/10 bg-[#0d0e0f] py-14 sm:py-20"
    >
      {/* Row 1: Solid Bone Display Gliding Left */}
      <div
        ref={row1Ref}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
      >
        {repeatedOne.map((word, idx) => (
          <span
            key={`r1-${idx}`}
            className="inline-flex items-center font-display text-[clamp(3rem,7vw,6.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#f4f1ea]"
          >
            {word}
            <span className="mx-6 inline-block h-2.5 w-2.5 rounded-full bg-[#b84a39] sm:mx-10" />
          </span>
        ))}
      </div>

      {/* Row 2: Hollow Architectural Stroke Gliding Right */}
      <div
        ref={row2Ref}
        className="mt-3 flex w-max items-center whitespace-nowrap will-change-transform sm:mt-4"
      >
        {repeatedTwo.map((word, idx) => (
          <span
            key={`r2-${idx}`}
            className="inline-flex items-center font-display text-[clamp(3rem,7vw,6.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em]"
            style={{
              color: "transparent",
              WebkitTextStroke: "1px rgba(244, 241, 234, 0.38)",
            }}
          >
            {word}
            <span className="mx-6 inline-block h-2.5 w-2.5 rounded-full bg-[#b84a39] sm:mx-10" />
          </span>
        ))}
      </div>
    </section>
  );
}
