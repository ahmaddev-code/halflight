"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DaylightCurtainSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const clipLayerRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const targetSplitRef = useRef(50);
  const currentSplitRef = useRef(50);
  const draggingRef = useRef(false);
  const userInteractedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const loop = () => {
      const target = targetSplitRef.current;
      const next = prefersReduced
        ? target
        : currentSplitRef.current + (target - currentSplitRef.current) * 0.14;
      currentSplitRef.current = next;

      if (clipLayerRef.current) {
        clipLayerRef.current.style.clipPath = `inset(0 ${(100 - next).toFixed(2)}% 0 0)`;
      }
      if (dividerRef.current) {
        dividerRef.current.style.left = `${next.toFixed(2)}%`;
      }

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const ctx = prefersReduced
      ? null
      : gsap.context(() => {
          ScrollTrigger.create({
            trigger: section,
            start: "top 85%",
            end: "bottom 15%",
            scrub: true,
            onUpdate: (self) => {
              if (userInteractedRef.current) return;
              targetSplitRef.current = 35 + self.progress * 30;
            },
          });
        }, section);

    return () => {
      cancelAnimationFrame(rafId);
      if (ctx) ctx.revert();
    };
  }, []);

  const updateTargetFromClientX = (clientX: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    targetSplitRef.current = Math.max(8, Math.min(92, raw));
  };

  return (
    <section
      id="halflight-study"
      ref={sectionRef}
      aria-label="Morning to Halflight daylight comparison"
      onPointerDown={(e) => {
        draggingRef.current = true;
        userInteractedRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateTargetFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateTargetFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={(e) => {
        draggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      className="relative h-[90svh] min-h-[560px] w-full cursor-ew-resize select-none overflow-hidden bg-[#0b0c0d] touch-none"
    >
      {/* RIGHT / BASE LAYER — Halflight Dusk */}
      <div className="absolute inset-0">
        <img
          src="/images/curtain-light-study.jpg"
          alt="Highland glass villa facade and slate garden path at Halflight Dusk"
          draggable={false}
          className="h-full w-full object-cover"
          style={{
            filter:
              "brightness(0.84) contrast(1.16) saturate(1.22) sepia(0.18)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 46% 36%, rgba(232,148,74,0.28), transparent 46%), linear-gradient(to top, rgba(8,8,10,0.6), transparent 42%)",
          }}
        />
      </div>

      {/* LEFT / CLIPPED LAYER — Morning Mist (rAF inertia clip-path) */}
      <div
        ref={clipLayerRef}
        className="pointer-events-none absolute inset-0 will-change-[clip-path]"
        style={{ clipPath: "inset(0 50% 0 0)" }}
      >
        <img
          src="/images/curtain-light-study.jpg"
          alt="Highland glass villa facade and slate garden path in Morning Highland Mist"
          draggable={false}
          className="h-full w-full object-cover"
          style={{
            filter:
              "brightness(1.16) contrast(0.95) saturate(0.82) hue-rotate(-8deg)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(164,196,222,0.22), rgba(212,226,238,0.10) 55%, rgba(10,16,24,0.34))",
          }}
        />
      </div>

      {/* Vertical 1px Hairline Curtain Divider + Minimal Circular Handle */}
      <div
        ref={dividerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-20 w-px bg-white/80 will-change-[left]"
        style={{ left: "50%" }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/25 text-white backdrop-blur-sm">
          <span className="font-mono text-[10px]">↔</span>
        </div>
      </div>

      {/* Two Whisper-Quiet Corner Labels */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex items-center justify-between px-6 sm:px-10 lg:px-14">
        <span className="text-[11px] font-medium tracking-[0.26em] text-white/75 uppercase drop-shadow">
          Morning
        </span>
        <span className="text-[11px] font-medium tracking-[0.26em] text-white/75 uppercase drop-shadow">
          Halflight
        </span>
      </div>
    </section>
  );
}
