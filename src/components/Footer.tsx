"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Check, Copy } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onStartProject: () => void;
}

export default function Footer({ onStartProject }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // GSAP scrub rise for the monumental edge-to-edge HALFlight wordmark
    const ctx = gsap.context(() => {
      if (wordmarkRef.current) {
        gsap.fromTo(
          wordmarkRef.current,
          { yPercent: 24 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top 88%",
              end: "bottom bottom",
              scrub: 0.6,
            },
          }
        );
      }
    }, footer);

    // Silky rAF-lerped cursor-tracking warm hearth glow (zero React re-renders)
    const target = { x: 50, y: 20 };
    const current = { x: 50, y: 20 };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      const rect = footer.getBoundingClientRect();
      target.x = ((e.clientX - rect.left) / rect.width) * 100;
      target.y = ((e.clientY - rect.top) / rect.height) * 100;
    };

    const loop = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;

      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(circle 520px at ${current.x.toFixed(1)}% ${current.y.toFixed(1)}%, rgba(184, 74, 57, 0.11), transparent 70%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    footer.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      footer.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("studio@halflight.arch").catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const jumpToSpaces = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent("halflight:jump-room", { detail: { progress: 0.54 } })
    );
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full overflow-hidden bg-[#050506] px-6 pt-20 pb-0 text-[#f4f1ea] sm:px-10 sm:pt-24 lg:px-16"
    >
      {/* Subtle Analog Film Grain */}
      <div aria-hidden="true" className="film-grain absolute inset-0" />

      {/* Ambient Top Twilight Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(184, 74, 57, 0.14), transparent 72%)",
        }}
      />

      {/* Cursor-Tracking Warm Hearth Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 520px at 50% 20%, rgba(184, 74, 57, 0.08), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Single Monumental Opening Invitation */}
        <div className="flex flex-col items-start justify-between gap-10 pb-14 lg:flex-row lg:items-end lg:pb-16">
          <div className="max-w-4xl">
            <p className="text-[10.5px] font-semibold tracking-[0.28em] text-[#b84a39] uppercase">
              New Commissions · 2026 — 2027
            </p>
            <h2 className="font-display mt-4 text-[clamp(3rem,7.2vw,6.8rem)] font-bold leading-[0.88] tracking-[-0.04em] text-[#f4f1ea]">
              Let’s shape a{" "}
              <span className="font-serif-accent italic font-light text-[#f4f1ea]/92">
                quiet
              </span>{" "}
              place.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#f4f1ea]/24 bg-transparent px-7 py-3.5 text-[11.5px] font-medium tracking-[0.14em] text-[#f4f1ea] uppercase transition-all duration-300 hover:border-[#b84a39] hover:bg-[#b84a39]"
            >
              <span>Begin a Conversation</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-light tracking-[0.04em] text-[#f4f1ea]/60 transition-colors hover:text-[#f4f1ea]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#b84a39]" />
                  <span className="text-[#f4f1ea]">Copied to clipboard</span>
                </>
              ) : (
                <>
                  <span>studio@halflight.arch</span>
                  <Copy className="h-3 w-3 opacity-65" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Clean 4-Column Architectural Index Grid */}
        <div className="grid grid-cols-1 gap-12 border-y border-[#f4f1ea]/12 py-11 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Col 1 — Edinburgh Studio */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#f4f1ea]/45 uppercase">
              Studio
            </p>
            <p className="mt-4 text-sm font-light leading-[1.8] text-[#f4f1ea]/82">
              18 St Stephen Street
              <br />
              Edinburgh, EH3 5AL
              <br />
              Scotland
            </p>
            <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-[#f4f1ea]/38 uppercase">
              55.9571° N · 3.2089° W
            </p>
          </div>

          {/* Col 2 — Navigation Index */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#f4f1ea]/45 uppercase">
              Index
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-[#f4f1ea]/72">
              {[
                { label: "About", href: "#spotlight" },
                { label: "Spaces", href: "#lounge", onClick: jumpToSpaces },
                { label: "Selected", href: "#selected-retreats" },
                { label: "Process", href: "#process" },
                { label: "Services", href: "#services" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={link.onClick}
                    className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-[#f4f1ea]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Compact Quarterly Dispatches */}
          <div className="sm:col-span-2 lg:col-span-4">
            <p className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#f4f1ea]/45 uppercase">
              Dispatches
            </p>
            <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-[#f4f1ea]/65">
              Quarterly field notes &amp; built retreats. No noise.
            </p>

            {subscribed ? (
              <div className="mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#f4f1ea] uppercase">
                <Check className="h-3.5 w-3.5 text-[#b84a39]" />
                <span>Subscribed</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 flex max-w-xs items-center gap-3 border-b border-[#f4f1ea]/25 pb-2.5 transition-colors focus-within:border-[#b84a39]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent text-sm font-light text-[#f4f1ea] placeholder:text-[#f4f1ea]/35 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to studio dispatches"
                  className="cursor-pointer text-sm text-[#b84a39] transition-transform duration-300 hover:translate-x-1 hover:text-[#f4f1ea]"
                >
                  →
                </button>
              </form>
            )}
          </div>

          {/* Col 4 — Elsewhere & Back to Top */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-3 lg:items-end">
            <div className="lg:text-right">
              <p className="font-mono text-[10px] font-semibold tracking-[0.24em] text-[#f4f1ea]/45 uppercase">
                Elsewhere
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-light text-[#f4f1ea]/72">
                {["Instagram", "Journal", "Press"].map((item) => (
                  <li key={item}>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onStartProject();
                      }}
                      className="inline-block transition-colors duration-300 hover:text-[#f4f1ea]"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#f4f1ea]/18 text-[#f4f1ea]/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b84a39] hover:bg-[#b84a39] hover:text-[#f4f1ea]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Minimal Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-[10.5px] font-light tracking-[0.18em] text-[#f4f1ea]/42 uppercase">
          <span>© 2026 HALFlight Architecture Studio</span>
          <span>Curated Lived Spaces — Edinburgh</span>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Rising Brand Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 -mx-6 -mb-[4.5vw] select-none overflow-hidden pt-4 text-center sm:-mx-10 lg:-mx-16"
      >
        <p
          ref={wordmarkRef}
          className="font-display whitespace-nowrap text-[21vw] font-bold uppercase leading-[0.76] tracking-[-0.03em] text-[#f4f1ea]/[0.92] will-change-transform"
        >
          HALF
          <span className="font-serif-accent italic font-light lowercase tracking-[-0.02em] text-[#b84a39]">
            light
          </span>
        </p>
      </div>
    </footer>
  );
}
