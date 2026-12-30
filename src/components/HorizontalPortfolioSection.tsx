"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export interface RetreatProject {
  id: string;
  num: string;
  name: string;
  location: string;
  area: string;
  year: string;
  meta: string;
  caption: string;
  overview: string;
  structure: string;
  glazing: string;
  material: string;
  lighting: string;
  image: string;
}

interface HorizontalPortfolioSectionProps {
  onSelectProject: (project: RetreatProject) => void;
}

const MONOGRAPH_PLATES: RetreatProject[] = [
  {
    id: "glen-etive",
    num: "01",
    name: "Glen Etive House",
    location: "Argyll, Scottish Highlands",
    area: "240 m²",
    year: "2025",
    meta: "Argyll · 240 m²",
    caption:
      "A symmetrical charred-oak axis drawing the eye straight toward the misty ridge.",
    overview:
      "Conceived as a quiet linear spine anchored into mossy granite, Glen Etive House balances deep shadow with razor-thin concealed light channels along smoked oak boarding. Every threshold frames a single uninterrupted view of the glen.",
    structure: "Glulam Douglas Fir & Dry-Stone Retaining Spine",
    glazing: "Triple-Glazed Low-Iron Black Steel Aperture",
    material: "Charred Scottish Oak & Hand-Trowelled Lime",
    lighting: "2400K Recessed Cove Grazers · Zero Downlights",
    image: "/images/retreat-1-etive.jpg",
  },
  {
    id: "loch-tay",
    num: "02",
    name: "Loch Tay Sanctuary",
    location: "Perthshire, Scotland",
    area: "185 m²",
    year: "2024",
    meta: "Perthshire · 185 m²",
    caption:
      "Corner-glazed master suite and freestanding basalt bath poised above calm loch water.",
    overview:
      "Designed around first light and late twilight over Loch Tay, the private wing unites a low timber platform bed and monolithic matte-black soaking tub inside one seamless glass corner. Heated oak boards carry barefoot warmth to the water's edge.",
    structure: "Cantilevered Steel Portal over Timber Decking",
    glazing: "360° Mitred Corner Floor-to-Ceiling Glass",
    material: "Quarter-Sawn Smoked Oak & Carved Basalt",
    lighting: "Low-Level Plinth Wash & Suspended Filaments",
    image: "/images/retreat-2-loch.jpg",
  },
  {
    id: "skye-dining",
    num: "03",
    name: "Skye Ridge Pavilion",
    location: "Isle of Skye, Hebrides",
    area: "160 m²",
    year: "2026",
    meta: "Isle of Skye · 160 m²",
    caption:
      "Panoramic corner dining bench framed by low cloud, heather slopes, and warm pendant light.",
    overview:
      "Perched above a shifting coastal glen, Skye Ridge Pavilion wraps its limewashed dining corner in two unbroken landscape windows. A single sculpted organic pendant anchors six seats while weather passes silently across the glass.",
    structure: "Insulated Cross-Laminated Timber Shell",
    glazing: "Acoustic Marine-Grade Structural Ribbon Glass",
    material: "Natural Hydraulic Lime Plaster & Oiled Elm",
    lighting: "Sculptural 2400K Organic Leaf Pendant",
    image: "/images/retreat-3-skye.jpg",
  },
  {
    id: "dry-stone-threshold",
    num: "04",
    name: "Dry-Stone Threshold",
    location: "Glen Coe Approach",
    area: "Site Entry",
    year: "2025",
    meta: "Dry-Laid Whinstone · Aged Oak",
    caption:
      "Hand-dressed whinstone arch and weathered oak double gates guarding the arrival path.",
    overview:
      "Every HALFlight retreat begins long before the front door. Local dry-stone masons built this arched entry wall without visible mortar so heather, fern, and moss knit the architecture permanently into the hillside.",
    structure: "Traditional Dry-Laid Scottish Whinstone Arch",
    glazing: "Open Portal Framing the Approach Axis",
    material: "Split-Face Quarry Stone & Hand-Forged Iron",
    lighting: "Concealed Low-Glare Path Bollards (2200K)",
    image: "/images/retreat-4-bothy.jpg",
  },
];

export default function HorizontalPortfolioSection({
  onSelectProject,
}: HorizontalPortfolioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [maxShift, setMaxShift] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const measure = () => {
      if (window.innerWidth < 768) {
        setMaxShift(0);
        return;
      }
      const shift = Math.max(0, track.scrollWidth - window.innerWidth);
      setMaxShift(shift);
    };

    measure();
    window.addEventListener("resize", measure);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => setScrollProgress(self.progress),
      });
    }, section);

    const refreshTimer = window.setTimeout(() => {
      measure();
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("resize", measure);
      ctx.revert();
    };
  }, []);

  const activePlateIdx = Math.min(
    MONOGRAPH_PLATES.length - 1,
    Math.floor(scrollProgress * MONOGRAPH_PLATES.length)
  );
  const translateX = -(scrollProgress * maxShift);

  return (
    <section
      id="selected-retreats"
      ref={sectionRef}
      aria-label="Selected Retreats Exhibition"
      className="relative w-full bg-[#f8f7f3] text-[#141414] md:h-[340vh]"
    >
      {/* Desktop Sticky Horizontal Exhibition */}
      <div className="hidden md:sticky md:top-0 md:flex md:h-[100svh] md:w-full md:flex-col md:justify-between md:overflow-hidden md:pt-24 md:pb-10">
        {/* Horizontal Moving Track */}
        <div
          ref={trackRef}
          className="flex flex-1 items-center gap-12 px-10 pr-24 will-change-transform lg:gap-16 lg:px-16 lg:pr-32"
          style={{
            transform: `translate3d(${translateX.toFixed(1)}px, 0, 0)`,
          }}
        >
          {/* Opening Architectural Thesis Panel */}
          <div className="flex w-[82vw] max-w-[620px] shrink-0 flex-col justify-center pr-6">
            <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
              03 · Selected Retreats
            </p>
            <h2 className="font-display mt-5 text-[clamp(2.8rem,5vw,4.8rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#141414]">
              Architecture that recedes until only{" "}
              <span className="font-serif-accent italic font-normal text-[#b84a39]">
                light
              </span>
              , stone, and quiet remain.
            </h2>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#141414]/15 pt-6">
              <div>
                <p className="font-display text-xl font-bold tracking-[-0.03em]">
                  14 Retreats
                </p>
                <p className="mt-1 text-[11px] text-[#141414]/55">
                  Built since 2018
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-[-0.03em]">
                  Highlands
                </p>
                <p className="mt-1 text-[11px] text-[#141414]/55">
                  &amp; Inner Hebrides
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-bold tracking-[-0.03em]">
                  Est. 2018
                </p>
                <p className="mt-1 text-[11px] text-[#141414]/55">
                  Edinburgh Studio
                </p>
              </div>
            </div>
          </div>

          {/* 4 Full-Height Monograph Plates */}
          {MONOGRAPH_PLATES.map((plate, idx) => {
            const parallaxX = (scrollProgress - (idx + 0.5) / 4) * -68;
            return (
              <article
                key={plate.id}
                className="relative w-[70vw] max-w-[780px] shrink-0"
              >
                {/* Faint Ghost Architectural Numeral */}
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute -top-14 left-0 select-none text-[8rem] font-bold leading-none tracking-[-0.05em] text-[#141414]/[0.06]"
                >
                  {plate.num}
                </span>

                <button
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => onSelectProject(plate)}
                  className="group relative block w-full cursor-pointer text-left"
                >
                  <div className="relative aspect-[16/10] max-h-[56vh] w-full overflow-hidden rounded-[3px] bg-[#e6e4de] shadow-[0_32px_70px_-34px_rgba(20,20,20,0.22)]">
                    <img
                      src={plate.image}
                      alt={plate.name}
                      loading="lazy"
                      style={{
                        transform: `scale(1.12) translate3d(${parallaxX.toFixed(1)}px, 0, 0)`,
                      }}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.15]"
                    />
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-6 border-t border-[#141414]/15 pt-4">
                    <div className="max-w-md">
                      <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.03em] text-[#141414]">
                        <span className="mr-3 font-mono text-xs font-medium tracking-[0.18em] text-[#b84a39]">
                          {plate.num}
                        </span>
                        {plate.name}
                      </h3>
                      <p className="mt-1.5 text-sm font-light leading-relaxed text-[#141414]/65">
                        {plate.caption}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="font-mono text-[10.5px] tracking-[0.16em] text-[#141414]/55 uppercase">
                        {plate.meta}
                      </p>
                      <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.18em] text-[#b84a39] uppercase">
                        Inspect Dossier
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Bottom Pinned Exhibition Progress Ruler */}
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-10 lg:px-14">
          <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase">
            <span className="font-semibold text-[#141414]">
              {String(activePlateIdx + 1).padStart(2, "0")} /{" "}
              {String(MONOGRAPH_PLATES.length).padStart(2, "0")}
            </span>
            <span className="hidden text-[#141414]/55 sm:inline">
              {MONOGRAPH_PLATES[activePlateIdx].name}
            </span>
          </div>

          <div className="relative h-px flex-1 bg-[#141414]/15">
            <div
              className="absolute inset-y-0 left-0 h-[2px] -translate-y-[0.5px] bg-[#b84a39]"
              style={{ width: `${Math.max(4, scrollProgress * 100)}%` }}
            />
          </div>

          <span className="font-mono text-[10px] tracking-[0.22em] text-[#141414]/55 uppercase">
            Keep scrolling →
          </span>
        </div>
      </div>

      {/* Mobile Vertical Stack Fallback */}
      <div className="px-6 py-20 md:hidden">
        <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
          03 · Selected Retreats
        </p>
        <h2 className="font-display mt-3 text-4xl font-bold leading-[0.95] tracking-[-0.035em]">
          Architecture that recedes until only{" "}
          <span className="font-serif-accent italic font-normal text-[#b84a39]">
            light
          </span>
          , stone, and quiet remain.
        </h2>

        <div className="mt-12 space-y-12">
          {MONOGRAPH_PLATES.map((plate) => (
            <button
              key={plate.id}
              type="button"
              onClick={() => onSelectProject(plate)}
              className="block w-full text-left"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-[#e6e4de]">
                <img
                  src={plate.image}
                  alt={plate.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 border-t border-[#141414]/15 pt-3">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#b84a39] uppercase">
                  {plate.num} · {plate.meta}
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold uppercase tracking-[-0.03em]">
                  {plate.name}
                </h3>
                <p className="mt-1 text-sm font-light text-[#141414]/65">
                  {plate.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
