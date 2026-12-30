"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 200;
const frameUrl = (idx: number) =>
  `/images/walkthrough/frame-${String(idx).padStart(3, "0")}.webp`;

function bandOpacity(
  p: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number
): number {
  if (p <= inStart || p >= outEnd) return 0;
  if (p < inEnd) return (p - inStart) / Math.max(0.001, inEnd - inStart);
  if (p > outStart) return (outEnd - p) / Math.max(0.001, outEnd - outStart);
  return 1;
}

interface UnifiedWalkthroughSectionProps {
  onStartProject: () => void;
}

export default function UnifiedWalkthroughSection({
  onStartProject,
}: UnifiedWalkthroughSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array(TOTAL_FRAMES).fill(null)
  );
  const [progress, setProgress] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cancelled = false;
    let targetFrame = 0;
    let currentFrame = 0;
    let lastDrawnIdx = -1;
    let rafId = 0;
    let hasPaintedOnce = false;

    const findNearestLoaded = (idx: number): HTMLImageElement | null => {
      const frames = framesRef.current;
      if (frames[idx]) return frames[idx];
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (idx - d >= 0 && frames[idx - d]) return frames[idx - d];
        if (idx + d < TOTAL_FRAMES && frames[idx + d]) return frames[idx + d];
      }
      return null;
    };

    const drawFrame = (idx: number, force = false) => {
      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, idx));
      if (!force && clamped === lastDrawnIdx && framesRef.current[clamped]) {
        return;
      }
      const img = findNearestLoaded(clamped);
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      if (cw === 0 || ch === 0) return;

      // Crisp object-fit: cover projection
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const sw = cw / scale;
      const sh = ch / scale;
      const sx = (iw - sw) * 0.5;
      const sy = (ih - sh) * 0.5;

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
      lastDrawnIdx = clamped;

      if (!hasPaintedOnce) {
        hasPaintedOnce = true;
        setCanvasReady(true);
      }
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      drawFrame(Math.round(currentFrame), true);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Progressive 2-stage loader:
    // Stage 1 loads frame 0 + every 8th keyframe immediately (< 1 MB) for instant paint & zero scroll blanks.
    // Stage 2 loads remaining frames smoothly in small background batches of 10.
    const loadOne = (i: number) =>
      new Promise<void>((resolve) => {
        if (cancelled || framesRef.current[i]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.src = frameUrl(i);
        const finish = () => {
          if (!cancelled) {
            framesRef.current[i] = img;
            if (i === 0 || Math.abs(i - Math.round(currentFrame)) <= 1) {
              drawFrame(Math.round(currentFrame), true);
            }
          }
          resolve();
        };
        if (typeof img.decode === "function") {
          img.decode().then(finish).catch(() => {
            img.onload = finish;
            img.onerror = () => resolve();
          });
        } else {
          img.onload = finish;
          img.onerror = () => resolve();
        }
      });

    const preload = async () => {
      await loadOne(0);
      if (cancelled) return;

      const keyframes: number[] = [];
      for (let i = 8; i < TOTAL_FRAMES; i += 8) keyframes.push(i);
      if (keyframes[keyframes.length - 1] !== TOTAL_FRAMES - 1) {
        keyframes.push(TOTAL_FRAMES - 1);
      }
      await Promise.all(keyframes.map(loadOne));
      if (cancelled) return;

      const rest: number[] = [];
      const keySet = new Set([0, ...keyframes]);
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (!keySet.has(i)) rest.push(i);
      }

      const BATCH = 10;
      for (let b = 0; b < rest.length; b += BATCH) {
        if (cancelled) break;
        await Promise.all(rest.slice(b, b + BATCH).map(loadOne));
      }
    };

    preload();

    // Silky 60fps rAF lerp loop driven by GSAP ScrollTrigger
    const tick = () => {
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.02) {
        currentFrame += prefersReduced ? diff : diff * 0.22;
        drawFrame(Math.round(currentFrame));
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        setProgress(p);
        targetFrame = Math.min(TOTAL_FRAMES - 1, Math.max(0, p * (TOTAL_FRAMES - 1)));
      },
    });

    const onJumpRoom = (ev: Event) => {
      const targetP = (ev as CustomEvent<{ progress: number }>).detail?.progress;
      if (typeof targetP !== "number" || !trackRef.current) return;
      const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(
        1,
        trackRef.current.offsetHeight - window.innerHeight
      );
      window.scrollTo({ top: top + scrollable * targetP, behavior: "smooth" });
    };
    window.addEventListener("halflight:jump-room", onJumpRoom);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("halflight:jump-room", onJumpRoom);
      cancelAnimationFrame(rafId);
      st.kill();
    };
  }, []);

  // Seamless chapter bands across the unified 680vh walkthrough (Approach -> Lounge -> Kitchen)
  const gateT = Math.min(1, progress / 0.24);
  const hero1Op = bandOpacity(progress, -0.1, 0.0, 0.16, 0.24);
  const hero2Op = bandOpacity(progress, 0.22, 0.3, 0.39, 0.46);
  const ctaOp = bandOpacity(progress, -0.1, 0.0, 0.38, 0.44);
  const loungeOp = bandOpacity(progress, 0.45, 0.52, 0.63, 0.69);
  const kitchenOp = bandOpacity(progress, 0.69, 0.76, 1.05, 1.15);

  // Subtle spatial recession in final 8% so the warm alabaster statement sheet glides over cleanly
  const exitT = Math.max(0, Math.min(1, (progress - 0.92) / 0.08));
  const frameRecedeScale = 1 - exitT * 0.035;
  const frameRecedeBright = 1.06 - exitT * 0.18;

  return (
    <section
      id="hero"
      ref={trackRef}
      aria-label="HALFlight Continuous Architectural Walkthrough"
      className="relative h-[680vh] w-full bg-[#0d0e0f]"
    >
      <div
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#0d0e0f] will-change-transform"
        style={{ transform: `scale(${frameRecedeScale.toFixed(4)})` }}
      >
        {/* Instant First-Frame WebP Fallback */}
        <img
          src="/images/walkthrough/frame-000.webp"
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover contrast-[1.03] transition-opacity duration-300 ${
            canvasReady ? "opacity-0" : "opacity-100"
          }`}
          style={{ filter: `brightness(${frameRecedeBright.toFixed(3)})` }}
        />

        {/* Progressive 200-Frame WebP Canvas Sequence (Zero <video> Overhead!) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full contrast-[1.03]"
          style={{ filter: `brightness(${frameRecedeBright.toFixed(3)})` }}
        />

        {/* Single Subtle Legibility Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15"
        />

        {/* Pure Floating Editorial Overlay */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end px-6 pt-24 pb-12 sm:px-10 sm:pb-14 lg:px-14">
          {/* Gate-Parting Split Headlines */}
          <div className="pointer-events-none relative mb-auto flex min-h-[260px] flex-1 items-center sm:min-h-[320px]">
            {/* 0%–24%: Split outward like opening wooden gate doors */}
            <div
              style={{ opacity: hero1Op }}
              className="absolute inset-x-0 flex flex-col justify-center will-change-transform"
            >
              <span
                aria-hidden="true"
                className="mb-5 block h-px w-10 bg-[#b84a39] will-change-transform"
                style={{ opacity: Math.max(0, 1 - gateT * 1.4) }}
              />
              <h1 className="font-display text-[clamp(3.2rem,8.4vw,7.8rem)] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
                <span
                  className="block will-change-transform"
                  style={{
                    transform: `translate3d(${(gateT * -140).toFixed(1)}px, ${(gateT * -56).toFixed(1)}px, 0)`,
                  }}
                >
                  CURATED
                </span>
                <span
                  className="block will-change-transform"
                  style={{
                    transform: `translate3d(${(gateT * 140).toFixed(1)}px, ${(gateT * -56).toFixed(1)}px, 0)`,
                  }}
                >
                  LIVED
                  <br />
                  <span className="font-serif-accent italic font-normal lowercase tracking-[-0.02em] text-white/95">
                    spaces
                  </span>
                </span>
              </h1>
              <p
                className="mt-6 max-w-md text-sm font-light leading-relaxed text-white/88 drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)] will-change-transform sm:text-[15px]"
                style={{
                  transform: `translate3d(0, ${(gateT * 28).toFixed(1)}px, 0)`,
                  opacity: Math.max(0, 1 - gateT * 1.4),
                }}
              >
                Quiet stone thresholds and timber warmth tuned to highland dusk.
              </p>
            </div>

            {/* 22%–46%: COMPOSED spaces rising in */}
            <div
              style={{
                opacity: hero2Op,
                transform: `translate3d(0, ${(0.34 - progress) * 260}px, 0)`,
              }}
              className="absolute left-0 flex max-w-4xl flex-col justify-center will-change-transform"
            >
              <h2 className="font-display text-[clamp(3.2rem,8.4vw,7.8rem)] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
                COMPOSED
                <br />
                <span className="font-serif-accent italic font-normal lowercase tracking-[-0.02em] text-white/95">
                  spaces
                </span>
              </h2>
            </div>
          </div>

          {/* Bottom-Left Pure Editorial Slot */}
          <div className="relative min-h-[52px] w-full max-w-lg">
            {/* Understated Frosted-Glass CTA (0%–44%) */}
            <div
              style={{ opacity: ctaOp }}
              className={
                ctaOp > 0.12 ? "pointer-events-auto" : "pointer-events-none"
              }
            >
              <button
                type="button"
                onClick={onStartProject}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-white/25 bg-black/30 px-6 py-3 text-[12px] font-medium tracking-[0.06em] text-[#f4f1ea] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#b84a39] hover:bg-[#b84a39]"
              >
                <span>Start a Project</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
            </div>

            {/* 45%–69%: Whisper-Clean Frameless Lounge Prose */}
            <div
              style={{
                opacity: loungeOp,
                transform: `translate3d(0, ${(1 - loungeOp) * 28}px, 0)`,
              }}
              className="pointer-events-none absolute bottom-0 left-0 w-full will-change-transform"
            >
              <h2 className="font-display text-[clamp(2.8rem,5.8vw,4.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
                The Lounge
              </h2>
              <p className="mt-3 max-w-md text-sm font-light leading-[1.82] text-white/86 drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                Eleven metres of glass facing west down the glen. A woodstove,
                two deep chairs, and nothing on the walls because the window is
                too much.
              </p>
            </div>

            {/* 69%–100%: Whisper-Clean Frameless Kitchen Prose */}
            <div
              style={{
                opacity: kitchenOp,
                transform: `translate3d(0, ${(1 - kitchenOp) * 28}px, 0)`,
              }}
              className="pointer-events-none absolute bottom-0 left-0 w-full will-change-transform"
            >
              <h2 className="font-display text-[clamp(2.8rem,5.8vw,4.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
                The Kitchen
              </h2>
              <p className="mt-3 max-w-md text-sm font-light leading-[1.82] text-white/86 drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                The table seats six under the lamp. A window runs the length of
                the bench, where the ridge watches in.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
