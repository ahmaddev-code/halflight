"use client";

import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { RetreatProject } from "./RetreatsMonographSection";

interface ProjectDossierDrawerProps {
  project: RetreatProject | null;
  onClose: () => void;
  onCommission: (scope: string) => void;
}

export default function ProjectDossierDrawer({
  project,
  onClose,
  onCommission,
}: ProjectDossierDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const specs = [
    { label: "Structure", value: project.structure },
    { label: "Glazing", value: project.glazing },
    { label: "Primary Material", value: project.material },
    { label: "Lighting", value: project.lighting },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} architectural dossier`}
      onClick={onClose}
      className="drawer-backdrop-in fixed inset-0 z-[95] flex justify-end bg-black/72 backdrop-blur-sm"
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="drawer-panel-in flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#f4f1ea]/12 bg-[#0d0e0f] text-[#f4f1ea] shadow-2xl"
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#f4f1ea]/10 bg-[#0d0e0f]/92 px-6 py-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] uppercase">
            <span className="text-[#b84a39]">Dossier {project.num}</span>
            <span className="text-[#f4f1ea]/35">·</span>
            <span className="text-[#f4f1ea]/70">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f4f1ea]/18 text-[#f4f1ea]/75 transition-colors hover:border-[#f4f1ea]/50 hover:text-[#f4f1ea]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Hero Photograph */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#151618]">
          <img
            src={project.image}
            alt={project.name}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0e0f] via-transparent to-transparent opacity-65" />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="font-mono text-[10.5px] tracking-[0.24em] text-[#b84a39] uppercase">
              {project.location} · {project.area} · {project.year}
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold uppercase leading-[0.92] tracking-[-0.035em] text-[#f4f1ea] sm:text-5xl">
              {project.name}
            </h2>

            <p className="mt-5 text-sm font-light leading-[1.82] text-[#f4f1ea]/80">
              {project.overview}
            </p>

            {/* 4 Precision Spec Rows */}
            <div className="mt-8 divide-y divide-[#f4f1ea]/12 border-y border-[#f4f1ea]/12">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.22em] text-[#f4f1ea]/50 uppercase">
                    {spec.label}
                  </span>
                  <span className="text-right text-sm font-light text-[#f4f1ea]/92">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Commission CTA */}
          <div className="mt-10 pt-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onCommission(`Architecture — Similar to ${project.name}`);
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#b84a39] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#f4f1ea] uppercase shadow-[0_18px_36px_-10px_rgba(184,74,57,0.65)] transition-colors hover:bg-[#cc5442]"
            >
              <span>Commission a Similar Retreat</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
