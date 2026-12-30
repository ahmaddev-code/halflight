"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface EditorialShowcaseSectionProps {
  onInquire: (scope: string) => void;
}

const RETREAT_PLATES = [
  {
    id: "glen-etive",
    num: "01",
    name: "Glen Etive House",
    meta: "Argyll · 240 m²",
    caption:
      "Eleven metres of triple-glazed western aperture anchored into mossy granite.",
    image: "/images/poster-lounge.jpg",
    wrapperClass: "lg:col-span-7",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "loch-tay",
    num: "02",
    name: "Loch Tay Pavilion",
    meta: "Perthshire · 185 m²",
    caption: "Single-storey smoked oak sanctuary framing the water ridge.",
    image: "/images/poster-kitchen.jpg",
    wrapperClass: "lg:col-span-5 lg:mt-24",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "skye-ridge",
    num: "03",
    name: "Skye Ridge Sanctuary",
    meta: "Isle of Skye · 145 m²",
    caption:
      "Dry-stone courtyard sheltering a monolithic hearth from Atlantic gales.",
    image: "/images/site-planning.jpg",
    wrapperClass: "lg:col-span-10 lg:col-start-2 mt-4 lg:mt-12",
    aspectClass: "aspect-[21/9]",
  },
] as const;

export default function EditorialShowcaseSection({
  onInquire,
}: EditorialShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hl-thesis-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".hl-plate-frame").forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(10% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frame,
              start: "top 84%",
              once: true,
            },
          }
        );

        const img = frame.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="selected-retreats"
      ref={sectionRef}
      className="relative w-full bg-white px-6 py-24 text-[#141414] sm:px-10 sm:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Top Architectural Thesis Row (12-Column Swiss Grid) */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#141414]/12 pb-12 lg:grid-cols-12">
          <div className="hl-thesis-reveal lg:col-span-3">
            <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
              03 · Selected Retreats
            </p>
          </div>

          <div className="hl-thesis-reveal lg:col-span-9">
            <h2 className="font-display max-w-4xl text-[clamp(2.4rem,5.2vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#141414]">
              Architecture that recedes until only{" "}
              <span className="font-serif-accent italic font-normal text-[#b84a39]">
                light
              </span>
              , stone, and quiet remain.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#141414]/10 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-bold tracking-[-0.03em] text-[#141414]">
                  14 Built Retreats
                </p>
                <p className="mt-1 text-xs text-[#141414]/55">
                  Private rural residences since 2018
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold tracking-[-0.03em] text-[#141414]">
                  Highlands &amp; Hebrides
                </p>
                <p className="mt-1 text-xs text-[#141414]/55">
                  Argyll, Perthshire &amp; Isle of Skye
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold tracking-[-0.03em] text-[#141414]">
                  Timber · Stone · Lime
                </p>
                <p className="mt-1 text-xs text-[#141414]/55">
                  Local quarries and windblown oak
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric 3-Plate Parallax Monograph Gallery */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-x-12">
          {RETREAT_PLATES.map((plate) => (
            <article key={plate.id} className={plate.wrapperClass}>
              <button
                type="button"
                onClick={() => onInquire(`Architecture — ${plate.name}`)}
                className="group block w-full cursor-pointer text-left"
              >
                <div
                  className={`hl-plate-frame relative w-full overflow-hidden rounded-[3px] bg-[#ebe9e4] ${plate.aspectClass}`}
                >
                  <img
                    src={plate.image}
                    alt={plate.name}
                    loading="lazy"
                    className="h-full w-full scale-110 object-cover transition-transform duration-700 group-hover:scale-[1.13]"
                  />
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-[#141414]/12 pt-4">
                  <div className="max-w-lg">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[#141414] sm:text-3xl">
                      <span className="mr-3 font-mono text-xs font-medium tracking-[0.16em] text-[#b84a39]">
                        {plate.num} —
                      </span>
                      {plate.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-light leading-relaxed text-[#141414]/65">
                      {plate.caption}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-[11px] font-medium tracking-[0.14em] text-[#141414]/55 uppercase">
                      {plate.meta}
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.16em] text-[#b84a39] uppercase opacity-80 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">
                      Inquire
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
