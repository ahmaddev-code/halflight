"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Moon, Sun, Sunrise, Sunset } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const LIGHT_PRESETS = [
  {
    id: "dawn",
    label: "Dawn Mist",
    time: "06:15",
    kelvin: "6100 K",
    val: 10,
    note: "Cool blue-grey valley mist rises past the glass while the stone holds the night chill.",
    icon: Sunrise,
  },
  {
    id: "noon",
    label: "Highland Overcast",
    time: "13:00",
    kelvin: "5200 K",
    val: 38,
    note: "Soft diffused northern daylight reveals raw limewash grain and smoked oak joints.",
    icon: Sun,
  },
  {
    id: "golden",
    label: "Low Sun",
    time: "17:40",
    kelvin: "3400 K",
    val: 70,
    note: "A low amber slant cuts eleven metres deep across the timber floor and hearth.",
    icon: Sunset,
  },
  {
    id: "halflight",
    label: "Halflight Dusk",
    time: "20:45",
    kelvin: "2400 K",
    val: 96,
    note: "Our namesake hour: twilight cobalt outside, warm woodstove ember glow within.",
    icon: Moon,
  },
] as const;

export default function HalflightHourSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [slider, setSlider] = useState(88);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hl-hour-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Compute live optical atmosphere from 0 (Dawn) -> 100 (Halflight Dusk)
  const t = slider / 100;
  const brightness = 1.18 - t * 0.42; // 1.18 -> 0.76
  const contrast = 0.96 + t * 0.22; // 0.96 -> 1.18
  const saturate = 0.84 + t * 0.34; // 0.84 -> 1.18
  const sepia = t > 0.45 ? (t - 0.45) * 0.38 : 0;

  // Live Solar Arc coordinates (Dawn left -> Zenith top -> Halflight Dusk right)
  const arcAngle = Math.PI * (1 - t);
  const sunCx = 56 + 44 * Math.cos(arcAngle);
  const sunCy = 48 - 38 * Math.sin(arcAngle);

  // Dynamic formatted clock (06:00 -> 21:00)
  const totalMinutes = Math.round(360 + t * 900);
  const hh = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const mm = String(totalMinutes % 60).padStart(2, "0");
  const kelvin = Math.round(6200 - t * 3800);

  const activePreset =
    slider < 25
      ? LIGHT_PRESETS[0]
      : slider < 55
        ? LIGHT_PRESETS[1]
        : slider < 82
          ? LIGHT_PRESETS[2]
          : LIGHT_PRESETS[3];

  return (
    <section
      id="halflight-hour"
      ref={sectionRef}
      className="relative w-full border-t border-[#141414]/8 bg-white px-6 py-24 text-[#141414] sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="hl-hour-reveal flex flex-col items-start justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
              Interactive Light Study
            </p>
            <h2 className="font-display mt-2 text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.01em] text-[#141414] sm:text-6xl lg:text-7xl">
              THE{" "}
              <span className="font-serif-accent italic font-normal lowercase tracking-normal text-[#b84a39]">
                halflight
              </span>{" "}
              HOUR
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase">
            {/* Live Minimalist Solar Arc SVG */}
            <svg
              viewBox="0 0 112 56"
              aria-hidden="true"
              className="hidden h-12 w-24 overflow-visible sm:block"
            >
              <line
                x1="6"
                y1="48"
                x2="106"
                y2="48"
                stroke="#b84a39"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <path
                d="M 12 48 A 44 38 0 0 1 100 48"
                fill="none"
                stroke="#141414"
                strokeOpacity="0.22"
                strokeWidth="1.25"
                strokeDasharray="3 4"
              />
              <circle
                cx={sunCx}
                cy={sunCy}
                r="8"
                fill="#b84a39"
                fillOpacity="0.18"
              />
              <circle cx={sunCx} cy={sunCy} r="4.25" fill="#b84a39" />
            </svg>
            <div className="hidden h-8 w-px bg-[#141414]/15 sm:block" />
            <div>
              <span className="block text-[10px] text-[#141414]/50">SOLAR TIME</span>
              <span className="text-xl font-semibold tabular-nums text-[#141414]">
                {hh}:{mm}
              </span>
            </div>
            <div className="h-8 w-px bg-[#141414]/15" />
            <div>
              <span className="block text-[10px] text-[#141414]/50">COLOR TEMP</span>
              <span className="text-xl font-semibold tabular-nums text-[#b84a39]">
                {kelvin} K
              </span>
            </div>
          </div>
        </div>

        {/* Live Optical Viewport */}
        <div className="hl-hour-reveal relative aspect-[16/9] max-h-[68vh] w-full overflow-hidden rounded-3xl border border-[#141414]/10 bg-[#0d0e0f] shadow-[0_36px_85px_-30px_rgba(20,20,20,0.28)]">
          <img
            src="/images/poster-kitchen.jpg"
            alt="HALFlight pavilion kitchen and ridge view lighting study"
            loading="lazy"
            style={{
              filter: `brightness(${brightness.toFixed(2)}) contrast(${contrast.toFixed(2)}) saturate(${saturate.toFixed(2)}) sepia(${sepia.toFixed(2)})`,
            }}
            className="h-full w-full object-cover transition-[filter] duration-150"
          />

          {/* Cool Dawn Tint (left) <-> Warm Amber/Ember Interior Glow (right) */}
          <div
            aria-hidden="true"
            style={{ opacity: Math.max(0, 0.45 - t * 0.65) }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#88b2d6]/30 via-transparent to-[#d4e2ee]/15 transition-opacity duration-200"
          />
          <div
            aria-hidden="true"
            style={{ opacity: Math.max(0, (t - 0.35) * 0.95) }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_54%_38%,rgba(232,144,68,0.28),transparent_48%),radial-gradient(circle_at_85%_68%,rgba(184,74,57,0.22),transparent_52%)] transition-opacity duration-200"
          />

          {/* Bottom Floating Narrative Pill */}
          <div className="room-glass-card absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-3 rounded-2xl p-5 sm:bottom-7 sm:left-7 sm:right-auto sm:max-w-md">
            <span className="text-[10px] font-semibold tracking-[0.26em] text-[#b84a39] uppercase">
              {activePreset.label} · {activePreset.time}
            </span>
            <p className="text-sm font-light leading-relaxed text-[#f4f1ea]/88">
              {activePreset.note}
            </p>
          </div>
        </div>

        {/* Interactive Slider + 4 Quick Time Presets */}
        <div className="mt-8 rounded-2xl border border-[#141414]/10 bg-[#f7f6f2] p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <label
                htmlFor="halflight-slider"
                className="mb-2.5 flex items-center justify-between text-[11px] font-medium tracking-[0.22em] text-[#141414]/60 uppercase"
              >
                <span>Drag to shift daylight</span>
                <span className="text-[#141414]">06:00 → 21:00</span>
              </label>
              <input
                id="halflight-slider"
                type="range"
                min={0}
                max={100}
                value={slider}
                onChange={(e) => setSlider(Number(e.target.value))}
                className="halflight-range w-full cursor-pointer"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {LIGHT_PRESETS.map((preset) => {
                const Icon = preset.icon;
                const isSelected = activePreset.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSlider(preset.val)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                      isSelected
                        ? "border-[#b84a39] bg-[#b84a39] text-[#f4f1ea]"
                        : "border-[#141414]/15 bg-white text-[#141414]/75 hover:border-[#141414]/40 hover:text-[#141414]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
