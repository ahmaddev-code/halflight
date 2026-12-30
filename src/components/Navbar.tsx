"use client";

import { useEffect, useState } from "react";
import { Menu, Plus, X } from "lucide-react";

interface NavbarProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: "About", href: "#spotlight" },
  { label: "Spaces", href: "#lounge" },
  { label: "Selected", href: "#selected-retreats" },
  { label: "Process", href: "#process" },
  { label: "Services", href: "#services" },
];

const LIGHT_SECTION_IDS = ["statement", "selected-retreats", "process"];

const TRACKED_SECTION_MAP = [
  { id: "hero", href: "#lounge" },
  { id: "statement", href: "#spotlight" },
  { id: "spotlight", href: "#spotlight" },
  { id: "selected-retreats", href: "#selected-retreats" },
  { id: "halflight-study", href: "#selected-retreats" },
  { id: "process", href: "#process" },
  { id: "services", href: "#services" },
];

export default function Navbar({ onStartProject }: NavbarProps) {
  const [overLight, setOverLight] = useState(false);
  const [inFooter, setInFooter] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#lounge");

  useEffect(() => {
    const onScroll = () => {
      const y = 32;
      let isLight = false;
      for (const id of LIGHT_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getAttribute("data-theme") === "dark") continue;
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom >= y) {
          isLight = true;
          break;
        }
      }
      setOverLight(isLight);

      const contactEl = document.getElementById("contact");
      setInFooter(
        Boolean(contactEl && contactEl.getBoundingClientRect().top <= 110)
      );

      let current = "#lounge";
      for (const item of TRACKED_SECTION_MAP) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 140) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("halflight:theme-change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("halflight:theme-change", onScroll);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false
  ) => {
    if (href === "#lounge") {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent("halflight:jump-room", {
          detail: { progress: 0.54 },
        })
      );
    }
    if (closeMobile) setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-all duration-500 sm:px-8 sm:pt-5 ${
        inFooter
          ? "pointer-events-none -translate-y-5 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        {/* Left: Minimalist Terracotta "+" Brand Mark + HALFlight Wordmark */}
        <a
          href="#hero"
          className={`group inline-flex items-center gap-2.5 transition-colors duration-300 ${
            overLight ? "text-[#141414]" : "text-[#f4f1ea]"
          }`}
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#b84a39] text-[#f4f1ea] shadow-md transition-transform duration-300 group-hover:rotate-90">
            <Plus className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="text-lg tracking-tight sm:text-xl">
            <span className="font-display font-bold uppercase tracking-[0.06em]">
              HALF
            </span>
            <span className="font-serif-accent italic font-normal tracking-normal">
              light
            </span>
          </span>
        </a>

        {/* Center: Translucent Frosted-Glass Pill Bar */}
        <nav
          aria-label="Primary navigation"
          className={`hidden items-center gap-1 rounded-full px-2 py-1.5 backdrop-blur-2xl transition-all duration-300 md:flex ${
            overLight ? "glass-pill-light text-[#141414]" : "glass-pill-dark text-[#f4f1ea]"
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`rounded-full px-4 py-1.5 text-[12px] font-medium tracking-[0.04em] transition-colors ${
                  overLight
                    ? isActive
                      ? "bg-[#141414]/10 text-[#141414]"
                      : "text-[#141414]/75 hover:bg-[#141414]/8 hover:text-[#141414]"
                    : isActive
                      ? "bg-[#f4f1ea]/15 text-[#f4f1ea]"
                      : "text-[#f4f1ea]/80 hover:bg-[#f4f1ea]/10 hover:text-[#f4f1ea]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Contact Link + Terracotta Rounded CTA */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href="#contact"
            className={`hidden text-[12px] font-medium tracking-[0.04em] transition-colors sm:inline-block ${
              overLight
                ? "text-[#141414]/75 hover:text-[#141414]"
                : "text-[#f4f1ea]/80 hover:text-[#f4f1ea]"
            }`}
          >
            Contact
          </a>
          <button
            type="button"
            onClick={onStartProject}
            className={`group inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[11.5px] font-medium tracking-[0.06em] uppercase transition-all duration-300 sm:px-5 sm:py-2.5 ${
              overLight
                ? "border-[#141414] bg-[#141414] text-[#f4f1ea] hover:border-[#b84a39] hover:bg-[#b84a39]"
                : "border-[#f4f1ea]/26 bg-[#0d0e0f]/45 text-[#f4f1ea] backdrop-blur-xl hover:border-[#b84a39] hover:bg-[#b84a39]"
            }`}
          >
            <span>Start a Project</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full md:hidden ${
              overLight ? "glass-pill-light text-[#141414]" : "glass-pill-dark text-[#f4f1ea]"
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`mx-auto mt-3 flex max-w-[1440px] flex-col gap-1 rounded-2xl p-3 md:hidden ${
            overLight ? "glass-pill-light text-[#141414]" : "glass-pill-dark text-[#f4f1ea]"
          }`}
        >
          {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href, true)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                overLight
                  ? "text-[#141414]/85 hover:bg-[#141414]/8 hover:text-[#141414]"
                  : "text-[#f4f1ea]/85 hover:bg-[#f4f1ea]/10 hover:text-[#f4f1ea]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
