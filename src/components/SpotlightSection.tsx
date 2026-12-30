"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Cinematic scroll-driven slow zoom + masked baseline title reveal
    const ctx = gsap.context(() => {
      if (zoomRef.current) {
        gsap.fromTo(
          zoomRef.current,
          { scale: 1.18 },
          {
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }

      gsap.from(".hl-spotlight-line", {
        yPercent: 105,
        duration: 0.95,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 95%",
          fastScrollEnd: true,
          once: true,
        },
      });
    }, section);

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      target.x = Math.max(
        -0.5,
        Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5)
      );
      target.y = Math.max(
        -0.5,
        Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5)
      );
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const loop = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      if (bgRef.current) {
        const tx = -current.x * 64; // +-32px
        const ty = -current.y * 40; // +-20px
        const rx = -current.y * 7; // +-3.5deg
        const ry = current.x * 9; // +-4.5deg
        bgRef.current.style.transform = `perspective(1200px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.12)`;
      }

      if (glowRef.current) {
        const gx = ((current.x + 0.5) * 100).toFixed(1);
        const gy = ((current.y + 0.5) * 100).toFixed(1);
        glowRef.current.style.background = `radial-gradient(circle 480px at ${gx}% ${gy}%, rgba(184,74,57,0.22), transparent 68%)`;
      }

      if (fgRef.current) {
        const fx = current.x * 28; // +-14px
        const fy = current.y * 16; // +-8px
        fgRef.current.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(loop);
    };

    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="spotlight"
      ref={sectionRef}
      aria-label="Story Led Spaces Philosophy"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#0b0c0d]"
    >
      {/* Full-Bleed Edge-to-Edge 3D Mouse-Depth Room Layer */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ transform: "scale(1.12)" }}
      >
        <div
          ref={zoomRef}
          className="h-full w-full will-change-transform"
          style={{ transform: "scale(1.12)" }}
        >
          <img
            src="/images/spotlight-main.jpg"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover brightness-[1.06] contrast-[1.04]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/25" />
      </div>

      {/* Subtle Cursor-Tracking Warm Hearth Glare */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle 480px at 50% 50%, rgba(184,74,57,0.18), transparent 68%)",
        }}
      />

      {/* Foreground Opposite-Depth Edge-to-Edge Typography with Masked Baseline Reveal */}
      <div
        ref={fgRef}
        className="relative z-20 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end px-6 pb-12 will-change-transform sm:px-10 sm:pb-16 lg:px-14"
      >
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(3.8rem,11vw,10.2rem)] font-bold uppercase leading-[0.82] tracking-[-0.04em] text-white drop-shadow-[0_16px_44px_rgba(0,0,0,0.55)]">
              <span className="block overflow-hidden pb-2">
                <span className="hl-spotlight-line block will-change-transform">
                  STORY LED
                </span>
              </span>
              <span className="block overflow-hidden pb-3">
                <span className="hl-spotlight-line font-serif-accent block italic font-normal lowercase tracking-[-0.02em] text-white/95 will-change-transform">
                  spaces
                </span>
              </span>
            </h2>
          </div>

          <div className="max-w-sm lg:col-span-4 lg:justify-self-end">
            <div className="mb-4 h-px w-12 bg-[#b84a39]" />
            <p className="text-sm font-light leading-[1.82] text-white/85 drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
              We design for the hour between afternoon and dusk—when timber
              warms, stone holds the last slant of light, and architecture
              recedes for the landscape.
            </p>
            <p className="mt-4 text-[10.5px] font-medium tracking-[0.26em] text-white/60 uppercase">
              Est. 2018 · Edinburgh
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
