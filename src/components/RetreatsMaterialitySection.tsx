"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface RetreatsMaterialitySectionProps {
  onInquire: (scope: string) => void;
}

const RETREATS = [
  {
    id: "glen-etive",
    num: "01",
    name: "Glen Etive House",
    location: "Argyll, Scottish Highlands",
    area: "240 m²",
    year: "2025",
    summary:
      "Charred larch and eleven metres of triple-glazed western aperture anchored into mossy granite.",
    image: "/images/poster-lounge.jpg",
  },
  {
    id: "loch-tay",
    num: "02",
    name: "Loch Tay Pavilion",
    location: "Perthshire, Scotland",
    area: "185 m²",
    year: "2024",
    summary:
      "A single-storey timber sanctuary where the oak dining bench runs unbroken toward the water ridge.",
    image: "/images/poster-kitchen.jpg",
  },
  {
    id: "skye-bothy",
    num: "03",
    name: "Skye Ridge Sanctuary",
    location: "Isle of Skye, Hebrides",
    area: "145 m²",
    year: "2026",
    summary:
      "Dry-stone walled courtyard protecting an intimate monolithic bath and hearth suite from Atlantic gales.",
    image: "/images/site-planning.jpg",
  },
] as const;

const MATERIALS = [
  {
    id: "oak",
    name: "Smoked Scottish Oak",
    origin: "Perthshire Windblown Timber",
    finish: "Hand-brushed raw oil",
    swatch: "linear-gradient(135deg, #4b382a 0%, #2e2017 55%, #1c130d 100%)",
    note: "Quarter-sawn boards that deepen to dark espresso around the hearth.",
  },
  {
    id: "whinstone",
    name: "Highland Whinstone",
    origin: "Local Quarry · Dry-Laid",
    finish: "Split-face natural",
    swatch: "linear-gradient(135deg, #5c615d 0%, #3a3e3c 55%, #232625 100%)",
    note: "Mass thermal walling that shelters the entry threshold and holds moss naturally.",
  },
  {
    id: "lime",
    name: "Trowelled Lime Plaster",
    origin: "Natural Hydraulic Lime",
    finish: "Cloud-matte hand trowel",
    swatch: "linear-gradient(135deg, #c9c3b8 0%, #a59f94 55%, #7c776e 100%)",
    note: "Breathable mineral walls that catch every subtle shift of dusk and firelight.",
  },
  {
    id: "bronze",
    name: "Unlacquered Bronze",
    origin: "Foundry Cast Hardware",
    finish: "Living wax patina",
    swatch: "linear-gradient(135deg, #8c5c3e 0%, #5e3824 55%, #301b10 100%)",
    note: "Door pulls, drip edges, and lamp fixtures that darken wherever hands rest.",
  },
] as const;

export default function RetreatsMaterialitySection({
  onInquire,
}: RetreatsMaterialitySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [retreatIdx, setRetreatIdx] = useState(0);
  const [matIdx, setMatIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hl-retreat-header", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
      gsap.from(".hl-retreat-card", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".hl-retreat-grid",
          start: "top 82%",
          once: true,
        },
      });
      gsap.from(".hl-mat-card", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".hl-mat-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeRetreat = RETREATS[retreatIdx];
  const activeMat = MATERIALS[matIdx];

  return (
    <section
      id="retreats"
      ref={sectionRef}
      className="relative w-full bg-white px-6 py-24 text-[#141414] sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* PART 1: SELECTED BUILT RETREATS */}
        <div className="hl-retreat-header flex flex-col items-start justify-between gap-4 pb-12 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
              Selected Archive
            </p>
            <h2 className="font-display mt-2 text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.01em] text-[#141414] sm:text-6xl lg:text-7xl">
              BUILT{" "}
              <span className="font-serif-accent italic font-normal lowercase tracking-normal text-[#141414]/85">
                retreats
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-sm font-light text-[#141414]/65">
            Select a commission to inspect location, footprint, and spatial
            atmosphere.
          </p>
        </div>

        <div className="hl-retreat-grid grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Retreat Selector List */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            <div className="space-y-3">
              {RETREATS.map((r, idx) => {
                const isActive = idx === retreatIdx;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onMouseEnter={() => setRetreatIdx(idx)}
                    onClick={() => setRetreatIdx(idx)}
                    className={`hl-retreat-card group flex w-full cursor-pointer items-start justify-between gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#b84a39] bg-[#f7f6f2] shadow-[0_18px_40px_-25px_rgba(184,74,57,0.35)]"
                        : "border-[#141414]/10 bg-white hover:border-[#141414]/25 hover:bg-[#faf9f6]"
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.24em] text-[#b84a39] uppercase">
                        {r.num} · {r.year} · {r.area}
                      </span>
                      <h3 className="font-display mt-1 text-3xl font-semibold uppercase tracking-tight text-[#141414]">
                        {r.name}
                      </h3>
                      <p className="mt-1 text-xs font-light text-[#141414]/60">
                        {r.location}
                      </p>
                    </div>
                    <ArrowUpRight
                      className={`mt-1 h-5 w-5 shrink-0 transition-transform ${
                        isActive
                          ? "text-[#b84a39] translate-x-0.5 -translate-y-0.5"
                          : "text-[#141414]/35"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#141414]/10 bg-[#f7f6f2] p-5">
              <p className="max-w-xs text-xs font-light leading-relaxed text-[#141414]/75">
                {activeRetreat.summary}
              </p>
              <button
                type="button"
                onClick={() => onInquire(`Architecture — Similar to ${activeRetreat.name}`)}
                className="ml-4 shrink-0 cursor-pointer rounded-full bg-[#b84a39] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#f4f1ea] uppercase hover:bg-[#cc5442]"
              >
                Inquire →
              </button>
            </div>
          </div>

          {/* Right: Smooth Crossfading Architectural Photo Frame */}
          <div className="hl-retreat-card lg:col-span-7">
            <div className="relative h-full min-h-[360px] w-full overflow-hidden rounded-3xl border border-[#141414]/10 bg-[#141517] shadow-[0_32px_75px_-30px_rgba(20,20,20,0.25)] sm:min-h-[440px]">
              {RETREATS.map((r, idx) => (
                <img
                  key={r.id}
                  src={r.image}
                  alt={r.name}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    idx === retreatIdx
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-105 opacity-0"
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0e0f]/80 via-transparent to-transparent" />
              <span className="glass-pill-dark absolute left-5 top-5 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.18em] text-[#f4f1ea]">
                {String(retreatIdx + 1).padStart(2, "0")} /{" "}
                {String(RETREATS.length).padStart(2, "0")}
              </span>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.26em] text-[#b84a39] uppercase">
                    {activeRetreat.location}
                  </span>
                  <p className="font-display text-3xl uppercase text-[#f4f1ea] sm:text-4xl">
                    {activeRetreat.name}
                  </p>
                </div>
                <span className="glass-pill-dark rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[#f4f1ea]">
                  {activeRetreat.area}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: TACTILE MATERIALITY SWATCH BAR */}
        <div className="mt-20 border-t border-[#141414]/10 pt-14">
          <div className="flex flex-col items-start justify-between gap-4 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
                Tactile Palette
              </p>
              <h3 className="font-display mt-1 text-4xl font-semibold uppercase tracking-tight text-[#141414] sm:text-5xl">
                MATERIALITY
              </h3>
            </div>
            <p className="max-w-md text-sm font-light text-[#141414]/72">
              <strong className="font-medium text-[#141414]">
                {activeMat.name}:
              </strong>{" "}
              {activeMat.note}
            </p>
          </div>

          <div className="hl-mat-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MATERIALS.map((mat, idx) => {
              const isSelected = idx === matIdx;
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setMatIdx(idx)}
                  className={`hl-mat-card group cursor-pointer overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#b84a39] bg-[#f7f6f2] -translate-y-1 shadow-[0_18px_36px_-22px_rgba(20,20,20,0.22)]"
                      : "border-[#141414]/10 bg-white hover:border-[#141414]/25 hover:bg-[#faf9f6]"
                  }`}
                >
                  <div
                    style={{ background: mat.swatch }}
                    className="h-24 w-full rounded-xl border border-black/10 shadow-inner transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <p className="font-display mt-4 text-2xl font-semibold uppercase tracking-tight text-[#141414]">
                    {mat.name}
                  </p>
                  <p className="mt-1 text-[11px] font-light text-[#141414]/55">
                    {mat.origin} · {mat.finish}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
        
      </div>
    </section>
  );
}
