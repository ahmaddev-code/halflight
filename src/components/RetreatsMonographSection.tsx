"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

interface RetreatsMonographSectionProps {
  onSelectProject: (project: RetreatProject) => void;
}

const RETREATS: RetreatProject[] = [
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

function MonographPlate({
  project,
  aspectClass,
  onSelect,
}: {
  project: RetreatProject;
  aspectClass: string;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group block w-full cursor-pointer text-left focus:outline-none"
    >
      <div
        className={`hl-mono-frame relative w-full overflow-hidden rounded-[2px] bg-[#eceae4] ${aspectClass}`}
      >
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="h-full w-full scale-110 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.13]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-500 group-hover:bg-black/22"
        >
          <span className="font-serif-accent translate-y-2 text-xl italic text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View Dossier — {project.num}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#141414]/12 pt-3.5">
        <span className="font-display text-xl font-semibold tracking-[-0.02em] text-[#141414] sm:text-2xl">
          <span className="mr-3 font-mono text-[11px] font-medium tracking-[0.16em] text-[#b84a39]">
            {project.num}
          </span>
          <span className="decoration-[#141414]/40 underline-offset-4 group-hover:underline">
            {project.name}
          </span>
        </span>
        <span className="shrink-0 text-[11px] font-light tracking-[0.06em] text-[#141414]/55">
          {project.year} · {project.meta}
        </span>
      </div>
      <p className="mt-1.5 max-w-md text-xs font-light leading-relaxed text-[#141414]/55">
        {project.caption}
      </p>
    </button>
  );
}

export default function RetreatsMonographSection({
  onSelectProject,
}: RetreatsMonographSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hl-mono-heading-line", {
        yPercent: 105,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          fastScrollEnd: true,
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".hl-mono-frame").forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(8% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frame,
              start: "top 95%",
              fastScrollEnd: true,
              once: true,
            },
          }
        );

        const img = frame.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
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
      aria-label="Built Retreats Monograph"
      className="relative w-full bg-[#f8f7f3] px-6 py-28 text-[#141414] sm:px-10 sm:py-36 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Clean Minimal Header Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#141414]/12 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
              Selected Works
            </p>
            <h2 className="font-display mt-2 overflow-hidden pb-1 text-5xl font-bold uppercase leading-[0.88] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              <span className="hl-mono-heading-line block will-change-transform">
                BUILT{" "}
                <span className="font-serif-accent italic font-normal lowercase tracking-[-0.02em] text-[#141414]/88">
                  retreats
                </span>
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-sm font-light leading-relaxed text-[#141414]/60">
            Four quiet commissions anchored into stone, water, and heather.
          </p>
        </div>

        {/* Asymmetric Museum Monograph Spread — Row 1 */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7">
            <MonographPlate
              project={RETREATS[0]}
              aspectClass="aspect-[16/10]"
              onSelect={() => onSelectProject(RETREATS[0])}
            />
          </div>
          <div className="lg:col-span-5 lg:mt-28">
            <MonographPlate
              project={RETREATS[1]}
              aspectClass="aspect-[4/5]"
              onSelect={() => onSelectProject(RETREATS[1])}
            />
          </div>
        </div>

        {/* Asymmetric Museum Monograph Spread — Row 2 */}
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-5">
            <MonographPlate
              project={RETREATS[2]}
              aspectClass="aspect-[4/5]"
              onSelect={() => onSelectProject(RETREATS[2])}
            />
          </div>
          <div className="lg:col-span-7 lg:mt-24">
            <MonographPlate
              project={RETREATS[3]}
              aspectClass="aspect-[16/10]"
              onSelect={() => onSelectProject(RETREATS[3])}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
