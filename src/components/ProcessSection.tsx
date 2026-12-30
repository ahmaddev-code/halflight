"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 24;

type StudioMode = "daylight" | "halflight" | "blueprint";

const STUDIO_MODES: { id: StudioMode; label: string }[] = [
  { id: "daylight", label: "Daylight" },
  { id: "halflight", label: "Halflight" },
  { id: "blueprint", label: "Blueprint" },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Intro",
    note: "Listening to the site, wind direction, and daily rituals.",
    frame: 0,
    yawOffset: -4,
    pitchOffset: 2,
    scale: 1.0,
  },
  {
    num: "02",
    title: "Atmosphere",
    note: "Calibrating shadow depth, glazing ratios, and twilight warmth.",
    frame: 6,
    yawOffset: -2,
    pitchOffset: 0,
    scale: 1.035,
  },
  {
    num: "03",
    title: "Design Direction",
    note: "Spatial massing, raw timber joinery, and mineral palettes.",
    frame: 12,
    yawOffset: 0,
    pitchOffset: -1.5,
    scale: 1.07,
  },
  {
    num: "04",
    title: "Making",
    note: "Working alongside stone masons, steel fabricators, and makers.",
    frame: 18,
    yawOffset: 2.5,
    pitchOffset: 0.5,
    scale: 1.04,
  },
  {
    num: "05",
    title: "Resolution",
    note: "Handover of a quiet, enduring home built to weather with grace.",
    frame: 23,
    yawOffset: 4,
    pitchOffset: 2,
    scale: 1.0,
  },
] as const;

const FRAME_SRCS = Array.from(
  { length: TOTAL_FRAMES },
  (_, i) => `/images/cutaway-3d/frame-${String(i).padStart(2, "0")}.webp`
);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const modelWrapRef = useRef<HTMLDivElement>(null);
  const modelImgRef = useRef<HTMLImageElement>(null);
  const floorShadowRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<StudioMode>("daylight");
  const modeRef = useRef<StudioMode>("daylight");
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [frameIdx, setFrameIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);

  const targetTilt = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ x: 0, y: 0 });
  const hoveringRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartX = useRef(0);
  const dragStartFrame = useRef(0);
  const targetFrame = useRef(0);
  const currentFrame = useRef(0);
  const lastRenderedFrame = useRef(0);
  const stageOffset = useRef({ yaw: -4, pitch: 2, scale: 1.0 });
  const currentScale = useRef(1.0);

  const isDark = mode === "halflight";

  // Sync theme change with Navbar immediately
  useEffect(() => {
    modeRef.current = mode;
    window.dispatchEvent(new Event("halflight:theme-change"));
  }, [mode]);

  // Preload all 24 transparent WebP frames cleanly on mount
  useEffect(() => {
    FRAME_SRCS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Masked baseline reveal for PROCESS headline
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hl-process-line", {
        yPercent: 105,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          fastScrollEnd: true,
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 60fps Interactive 3D Floating / Mouse-Tilt / Frame-Orbit Loop
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const startTime = performance.now();

    const loop = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      let desiredYaw = stageOffset.current.yaw;
      let desiredPitch = stageOffset.current.pitch;
      let desiredFloatY = 0;

      if (!hoveringRef.current && !draggingRef.current && !prefersReduced) {
        desiredYaw += Math.sin(elapsed * 0.85) * 3.5;
        desiredPitch += Math.cos(elapsed * 0.65) * 1.4;
        desiredFloatY = Math.sin(elapsed * 1.15) * 6;
      } else {
        desiredYaw += targetTilt.current.x * 15;
        desiredPitch += -targetTilt.current.y * 10;
      }

      currentTilt.current.x += (desiredYaw - currentTilt.current.x) * 0.085;
      currentTilt.current.y += (desiredPitch - currentTilt.current.y) * 0.085;

      currentFrame.current +=
        (targetFrame.current - currentFrame.current) * 0.14;
      const nextRounded = Math.max(
        0,
        Math.min(TOTAL_FRAMES - 1, Math.round(currentFrame.current))
      );
      if (nextRounded !== lastRenderedFrame.current) {
        lastRenderedFrame.current = nextRounded;
        setFrameIdx(nextRounded);
      }

      const ry = currentTilt.current.x;
      const rx = currentTilt.current.y;
      currentScale.current +=
        (stageOffset.current.scale - currentScale.current) * 0.08;

      if (modelWrapRef.current) {
        modelWrapRef.current.style.transform = `translate3d(0, ${desiredFloatY.toFixed(2)}px, 0) scale(${currentScale.current.toFixed(4)}) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      if (modelImgRef.current) {
        const sx = (-ry * 1.8).toFixed(1);
        const sy = (28 + rx * 1.4).toFixed(1);
        const m = modeRef.current;
        if (m === "halflight") {
          modelImgRef.current.style.filter = `brightness(0.88) contrast(1.18) saturate(1.22) drop-shadow(${sx}px ${sy}px 42px rgba(0, 0, 0, 0.7))`;
        } else if (m === "blueprint") {
          modelImgRef.current.style.filter = `grayscale(100%) contrast(1.24) brightness(1.04) drop-shadow(${sx}px ${sy}px 30px rgba(20, 20, 20, 0.18))`;
        } else {
          modelImgRef.current.style.filter = `drop-shadow(${sx}px ${sy}px 36px rgba(20, 20, 20, 0.22))`;
        }
      }

      if (floorShadowRef.current) {
        const shX = (-ry * 2.2).toFixed(1);
        const shScale = (1 - desiredFloatY * 0.014).toFixed(3);
        const baseOp = modeRef.current === "halflight" ? 0.52 : 0.22;
        const shOp = Math.max(0.08, baseOp - desiredFloatY * 0.008).toFixed(3);
        floorShadowRef.current.style.transform = `translate3d(${shX}px, 0, 0) scaleX(${shScale})`;
        floorShadowRef.current.style.opacity = shOp;
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleSelectStep = (idx: number) => {
    setActiveStepIdx(idx);
    const step = PROCESS_STEPS[idx];
    targetFrame.current = step.frame;
    stageOffset.current = {
      yaw: step.yawOffset,
      pitch: step.pitchOffset,
      scale: step.scale,
    };
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    hoveringRef.current = true;
    targetTilt.current = {
      x: Math.max(-0.5, Math.min(0.5, nx)) * 2,
      y: Math.max(-0.5, Math.min(0.5, ny)) * 2,
    };
  };

  const handleStageMouseLeave = () => {
    hoveringRef.current = false;
    targetTilt.current = { x: 0, y: 0 };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setIsDragging(true);
    setHasDragged(true);
    dragStartX.current = e.clientX;
    dragStartFrame.current = targetFrame.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartX.current;
    const next = dragStartFrame.current + dx * 0.065;
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, next));
    targetFrame.current = clamped;

    const approxStage = Math.min(
      PROCESS_STEPS.length - 1,
      Math.floor((clamped / (TOTAL_FRAMES - 1)) * PROCESS_STEPS.length)
    );
    if (approxStage !== activeStepIdx) {
      setActiveStepIdx(approxStage);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const activeStep = PROCESS_STEPS[activeStepIdx];
  const progressPct = (frameIdx / (TOTAL_FRAMES - 1)) * 100;

  const sectionBgClass =
    mode === "halflight"
      ? "bg-[#111213] text-[#f4f1ea]"
      : mode === "blueprint"
        ? "bg-[#f2f1ed] text-[#141414]"
        : "bg-white text-[#141414]";

  return (
    <section
      id="process"
      ref={sectionRef}
      data-theme={isDark ? "dark" : "light"}
      aria-label="Interactive 3D Architectural Cutaway Process"
      className={`relative flex min-h-[92svh] w-full flex-col justify-between overflow-hidden px-6 py-24 transition-colors duration-700 sm:px-10 sm:py-28 lg:px-14 ${sectionBgClass}`}
    >
      {/* Header + Whisper-Minimal Studio Mode Tabs */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
              Architectural Cutaway
            </p>
            <div
              role="tablist"
              aria-label="3D Studio Lighting Mode"
              className="flex items-center gap-4"
            >
              {STUDIO_MODES.map((m) => {
                const isActive = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setMode(m.id)}
                    className={`cursor-pointer border-b pb-0.5 text-[10px] font-medium tracking-[0.22em] uppercase transition-all duration-300 ${
                      isActive
                        ? "border-[#b84a39] opacity-100"
                        : "border-transparent opacity-45 hover:opacity-85"
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          <h2 className="font-display mt-2 overflow-hidden pb-1 text-6xl font-bold uppercase leading-[0.86] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
            <span className="hl-process-line block will-change-transform">
              PROCESS
            </span>
          </h2>
        </div>

        <div
          key={activeStep.num}
          className="max-w-sm text-left transition-opacity duration-500 sm:text-right"
        >
          <p
            className={`text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-500 ${
              isDark ? "text-[#f4f1ea]/55" : "text-[#141414]/55"
            }`}
          >
            {activeStep.num} · {activeStep.title}
          </p>
          <p
            className={`mt-1 text-sm font-normal leading-relaxed transition-colors duration-500 ${
              isDark ? "text-[#f4f1ea]/78" : "text-[#141414]/78"
            }`}
          >
            {activeStep.note}
          </p>
        </div>
      </div>

      {/* True Interactive Floating 3D Cutaway Stage */}
      <div
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ perspective: "1400px" }}
        className={`relative mx-auto my-6 flex w-full max-w-[1260px] flex-1 select-none flex-col items-center justify-center touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Warm Twilight Ember Aura behind model (Halflight mode only) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
            mode === "halflight" ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(ellipse 56% 48% at 50% 50%, rgba(214, 116, 66, 0.22), transparent 68%)",
          }}
        />

        {/* Minimal Drafting Corner Registration Ticks (Blueprint mode only) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-4 transition-opacity duration-500 ${
            mode === "blueprint" ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="absolute left-0 top-0 font-mono text-xs text-[#141414]/45">
            +
          </span>
          <span className="absolute right-0 top-0 font-mono text-xs text-[#141414]/45">
            +
          </span>
          <span className="absolute bottom-0 left-0 font-mono text-xs text-[#141414]/45">
            +
          </span>
          <span className="absolute bottom-0 right-0 font-mono text-xs text-[#141414]/45">
            +
          </span>
        </div>

        <div
          ref={modelWrapRef}
          style={{ transformStyle: "preserve-3d" }}
          className="relative z-10 flex w-full items-center justify-center will-change-transform"
        >
          <img
            ref={modelImgRef}
            src={FRAME_SRCS[frameIdx]}
            alt="Floating 3D isometric architectural villa cutaway"
            draggable={false}
            className="max-h-[56vh] w-full max-w-[1160px] object-contain transition-[filter] duration-500 will-change-[filter]"
            style={{
              filter: "drop-shadow(0px 28px 36px rgba(20, 20, 20, 0.22))",
            }}
          />
        </div>

        {/* Realistic Soft Elliptical Studio Floor Shadow */}
        <div
          ref={floorShadowRef}
          aria-hidden="true"
          className="pointer-events-none mt-4 h-7 w-[68%] max-w-[780px] rounded-full transition-colors duration-700 will-change-[transform,opacity]"
          style={{
            background: isDark
              ? "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.72) 0%, transparent 72%)"
              : "radial-gradient(ellipse at center, rgba(20, 20, 20, 0.22) 0%, transparent 72%)",
          }}
        />

        {/* Subtle Micro-Hint (fades out permanently once user drags) */}
        <p
          aria-hidden="true"
          className={`mt-3 text-[10px] font-medium tracking-[0.26em] uppercase transition-opacity duration-500 ${
            hasDragged ? "opacity-0" : "opacity-100"
          } ${isDark ? "text-[#f4f1ea]/35" : "text-[#141414]/35"}`}
        >
          Drag to orbit
        </p>
      </div>

      {/* Clean 5-Stage Clickable Camera Preset Hairline */}
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-2 flex justify-end">
          <span className="font-mono text-[9.5px] tracking-[0.26em] uppercase opacity-40">
            SCALE 1 : 50 · 240 M² GIA
          </span>
        </div>
        <div
          className={`mb-3 h-px w-full overflow-hidden transition-colors duration-500 ${
            isDark ? "bg-[#f4f1ea]/15" : "bg-[#141414]/15"
          }`}
        >
          <div
            className="h-full bg-[#b84a39] transition-all duration-200"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>

        <div className="grid grid-cols-5 gap-2 sm:gap-4">
          {PROCESS_STEPS.map((step, idx) => {
            const reached = idx <= activeStepIdx;
            const isCurrent = idx === activeStepIdx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => handleSelectStep(idx)}
                className={`cursor-pointer text-left transition-opacity duration-300 hover:opacity-100 ${
                  isCurrent
                    ? "opacity-100"
                    : reached
                      ? "opacity-75"
                      : "opacity-40"
                }`}
              >
                <span
                  className={`block font-mono text-[9.5px] tracking-[0.2em] ${
                    isCurrent
                      ? "text-[#b84a39]"
                      : isDark
                        ? "text-[#f4f1ea]/45"
                        : "text-[#141414]/45"
                  }`}
                >
                  {step.num}
                </span>
                <p
                  className={`mt-0.5 truncate text-xs font-medium tracking-tight transition-colors duration-500 sm:text-sm ${
                    isDark ? "text-[#f4f1ea]" : "text-[#141414]"
                  }`}
                >
                  {step.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
