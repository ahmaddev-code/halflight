"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [parting, setParting] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setMounted(false);
      return;
    }

    const duration = 1250;
    const start = performance.now();
    let rafId = 0;
    let partTimer: number | undefined;
    let unmountTimer: number | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        partTimer = window.setTimeout(() => {
          setParting(true);
          unmountTimer = window.setTimeout(() => setMounted(false), 900);
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (partTimer) window.clearTimeout(partTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  const shutterEasing = "850ms cubic-bezier(0.76, 0, 0.24, 1)";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] ${parting ? "pointer-events-none" : ""}`}
    >
      {/* Top Split Shutter Panel */}
      <div
        className="absolute inset-x-0 top-0 h-[50.5vh] overflow-hidden bg-[#070809]"
        style={{
          transform: parting ? "translateY(-100%)" : "translateY(0%)",
          transition: `transform ${shutterEasing}`,
        }}
      >
        <div className="film-grain absolute inset-0" />
      </div>

      {/* Bottom Split Shutter Panel */}
      <div
        className="absolute inset-x-0 bottom-0 h-[50.5vh] overflow-hidden bg-[#070809]"
        style={{
          transform: parting ? "translateY(100%)" : "translateY(0%)",
          transition: `transform ${shutterEasing}`,
        }}
      >
        <div className="film-grain absolute inset-0" />
      </div>

      {/* Center Architectural Wordmark & Expanding Hairlines */}
      <div
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 px-6 text-[#f4f1ea]"
        style={{
          opacity: parting ? 0 : 1,
          transition: "opacity 240ms ease",
        }}
      >
        <div className="flex w-full max-w-md items-center justify-center gap-5 sm:gap-7">
          <span
            className="h-px flex-1 origin-right bg-[#f4f1ea]/22"
            style={{ transform: `scaleX(${Math.max(0.1, pct / 100)})` }}
          />
          <p className="shrink-0 text-4xl tracking-tight sm:text-5xl">
            <span className="font-display font-bold uppercase tracking-[0.06em]">
              HALF
            </span>
            <span className="font-serif-accent italic font-light tracking-normal text-[#b84a39]">
              light
            </span>
          </p>
          <span
            className="h-px flex-1 origin-left bg-[#f4f1ea]/22"
            style={{ transform: `scaleX(${Math.max(0.1, pct / 100)})` }}
          />
        </div>

        <div className="flex items-center gap-4 text-[9.5px] font-medium tracking-[0.3em] text-[#f4f1ea]/48 uppercase">
          <span>Edinburgh · Highlands</span>
          <span className="font-mono tabular-nums text-[#f4f1ea]/72">
            {String(pct).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
