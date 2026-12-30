"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface ServicesSectionProps {
  onSelectService: (service: string) => void;
}

const SERVICE_ROWS = [
  {
    id: "architecture",
    num: "01",
    title: "Architecture",
    detail:
      "New-build rural sanctuaries, extensions & site-responsive timber pavilions.",
    preview: "/images/srv-architecture.jpg",
  },
  {
    id: "interiors",
    num: "02",
    title: "Interior Design",
    detail:
      "Limewashed walls, bespoke oak joinery, stone hearths & quiet acoustics.",
    preview: "/images/srv-interiors.jpg",
  },
  {
    id: "turnkey",
    num: "03",
    title: "Full Build & Turnkey",
    detail:
      "End-to-end technical delivery, craft supervision & bespoke furnishing.",
    preview: "/images/srv-turnkey.jpg",
  },
] as const;

const EDITORIAL_PLATES = [
  {
    num: "01",
    title: "Material Studies",
    copy: "Glowing hearths, hand-trowelled lime plaster, smoked Scottish oak, and honest raw warmth.",
    image: "/images/plate-materials.jpg",
  },
  {
    num: "02",
    title: "Kitchen & Joinery",
    copy: "Monolithic honed slate islands, concealed linear lighting, and bespoke dark timber cabinetry.",
    image: "/images/plate-site.jpg",
  },
  {
    num: "03",
    title: "Lighting Direction",
    copy: "Calibrating dawn mist reflections, sheer linen drapery, and hearth-centered dusk atmosphere.",
    image: "/images/plate-lighting.jpg",
  },
] as const;

export default function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pointerReady, setPointerReady] = useState(false);
  const [revealed, setRevealed] = useState(true);

  const cursorTarget = useRef({ x: 0, y: 0 });
  const cursorCurrent = useRef({ x: 0, y: 0 });
  const listHeightRef = useRef(420);

  // Safe IntersectionObserver entrance (never leaves content stuck invisible)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const rect = section.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.95) {
      setRevealed(false);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Smooth rAF inertia for the cursor-following preview plate
  useEffect(() => {
    let rafId = 0;
    const loop = () => {
      const dx = cursorTarget.current.x - cursorCurrent.current.x;
      cursorCurrent.current.x += dx * 0.14;
      cursorCurrent.current.y +=
        (cursorTarget.current.y - cursorCurrent.current.y) * 0.14;

      if (previewRef.current) {
        const tilt = Math.max(-5, Math.min(5, dx * 0.08));
        const maxY = Math.max(96, listHeightRef.current - 96);
        const clampedY = Math.max(96, Math.min(maxY, cursorCurrent.current.y));
        const px = cursorCurrent.current.x - 140;
        const py = clampedY - 96;
        previewRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const syncPointer = (e: React.MouseEvent<HTMLDivElement>, snap = false) => {
    const rect = e.currentTarget.getBoundingClientRect();
    listHeightRef.current = rect.height;
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    cursorTarget.current.x = nx;
    cursorTarget.current.y = ny;
    if (snap) {
      cursorCurrent.current.x = nx;
      cursorCurrent.current.y = ny;
    }
    if (!pointerReady) setPointerReady(true);
  };

  const activeService = SERVICE_ROWS.find((s) => s.id === hoveredId);
  const showPreview = Boolean(activeService && pointerReady);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#080808] px-6 py-24 text-[#f4f1ea] sm:px-10 sm:py-32 lg:px-14"
    >
      <div aria-hidden="true" className="film-grain absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 pb-12 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
              Capabilities
            </p>
            <h2 className="font-display mt-2 text-5xl font-bold uppercase leading-[0.88] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              How We Can{" "}
              <span className="font-serif-accent italic font-normal lowercase tracking-[-0.02em] text-[#f4f1ea]/92">
                help you
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-[#f4f1ea]/65">
            From raw highland plot to the final linen curtain—every commission
            is led by a single multidisciplinary studio team.
          </p>
        </div>

        {/* FIND-Style Interactive Rows with Clamped Cursor-Following Preview Plate */}
        <div
          ref={listRef}
          onMouseEnter={(e) => syncPointer(e, true)}
          onMouseMove={(e) => syncPointer(e, false)}
          onMouseLeave={() => {
            setHoveredId(null);
            setPointerReady(false);
          }}
          className="relative divide-y divide-[#f4f1ea]/12 border-y border-[#f4f1ea]/12"
        >
          {/* Floating Cursor-Following Architectural Preview Plate (Desktop, clamped inside list) */}
          <div
            ref={previewRef}
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 z-20 hidden h-[192px] w-[280px] overflow-hidden rounded-[3px] ring-1 ring-white/15 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85)] transition-opacity duration-250 md:block ${
              showPreview ? "opacity-100" : "opacity-0"
            }`}
          >
            {SERVICE_ROWS.map((row) => (
              <img
                key={row.id}
                src={row.preview}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                  hoveredId === row.id ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            {activeService && (
              <span className="absolute bottom-3 left-3.5 font-mono text-[9.5px] tracking-[0.22em] text-white/90 uppercase">
                {activeService.num} · {activeService.title}
              </span>
            )}
          </div>

          {SERVICE_ROWS.map((row, idx) => {
            const isDimmed = hoveredId !== null && hoveredId !== row.id;
            return (
              <button
                key={row.id}
                type="button"
                onMouseEnter={() => setHoveredId(row.id)}
                onClick={() => onSelectService(row.title)}
                style={{
                  transitionDelay: revealed ? `${idx * 65}ms` : "0ms",
                }}
                className={`group relative flex w-full cursor-pointer flex-col items-start justify-between gap-4 py-9 text-left transition-all duration-500 hover:bg-[#f4f1ea]/[0.018] sm:flex-row sm:items-center sm:py-12 ${
                  revealed
                    ? isDimmed
                      ? "translate-y-0 opacity-35"
                      : "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >
                <div className="relative z-10 flex items-baseline gap-5 sm:gap-9">
                  <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#b84a39]">
                    {row.num}
                  </span>
                  <div>
                    <h3 className="font-display text-4xl font-bold uppercase tracking-[-0.04em] text-[#f4f1ea] transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl lg:text-6xl">
                      {row.title}
                    </h3>
                    <p className="mt-2 max-w-md text-xs font-light text-[#f4f1ea]/62 sm:text-sm">
                      {row.detail}
                    </p>
                  </div>
                </div>

                <span className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center self-end rounded-full border border-[#f4f1ea]/22 text-[#f4f1ea] transition-all duration-300 group-hover:border-[#b84a39] group-hover:bg-[#b84a39] sm:self-center">
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>

                {/* Expanding Terracotta Bottom Hairline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-[#b84a39] transition-all duration-500 group-hover:w-full"
                />
              </button>
            );
          })}
        </div>

        {/* 3-Column Frameless Architectural Monograph Plates */}
        <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
          {EDITORIAL_PLATES.map((plate, idx) => (
            <article
              key={plate.title}
              style={{
                transitionDelay: revealed ? `${120 + idx * 80}ms` : "0ms",
              }}
              className={`group transition-all duration-700 ${
                revealed
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-[#141517]">
                <img
                  src={plate.image}
                  alt={plate.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 border-t border-[#f4f1ea]/15 pt-4">
                <span className="font-mono text-[10.5px] font-medium tracking-[0.22em] text-[#b84a39]">
                  {plate.num}
                </span>
                <h3 className="font-display mt-1.5 text-2xl font-bold uppercase tracking-[-0.03em] text-[#f4f1ea] sm:text-3xl">
                  {plate.title}
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#f4f1ea]/65">
                  {plate.copy}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
