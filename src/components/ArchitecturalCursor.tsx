"use client";

import { useEffect, useRef, useState } from "react";

export default function ArchitecturalCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || prefersReduced) return;

    setEnabled(true);

    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let activeLabel: string | null = null;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      const el = document.elementFromPoint(e.clientX, e.clientY);
      const tagged = el?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = tagged?.getAttribute("data-cursor") || null;

      if (nextLabel !== activeLabel) {
        activeLabel = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onLeave = () => {
      target.x = -120;
      target.y = -120;
      activeLabel = null;
      setLabel(null);
    };

    const loop = () => {
      ring.x += (target.x - ring.x) * 0.14;
      ring.y += (target.y - ring.y) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x.toFixed(1)}px, ${ring.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Inner crisp terracotta dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full bg-[#b84a39] transition-opacity duration-200 ${
          label ? "opacity-0" : "opacity-100"
        }`}
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />

      {/* Lagging outer ring -> expands into sleek dark frosted label pill */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,backdrop-filter] duration-200 ease-out ${
          label
            ? "h-9 min-w-[82px] border border-[#f4f1ea]/22 bg-[#0d0e0f]/82 px-3.5 text-[#f4f1ea] shadow-[0_14px_30px_rgba(0,0,0,0.4)] backdrop-blur-md"
            : "h-9 w-9 border border-[#b84a39]/75 bg-transparent"
        }`}
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        {label && (
          <span className="whitespace-nowrap text-[9.5px] font-semibold tracking-[0.22em] uppercase">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
