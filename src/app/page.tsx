"use client";

import { useState } from "react";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import UnifiedWalkthroughSection from "@/components/UnifiedWalkthroughSection";
import StudioStatementSection from "@/components/StudioStatementSection";
import SpotlightSection from "@/components/SpotlightSection";
import RetreatsMonographSection, {
  type RetreatProject,
} from "@/components/RetreatsMonographSection";
import DaylightCurtainSection from "@/components/DaylightCurtainSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import ProjectDossierDrawer from "@/components/ProjectDossierDrawer";
import ProjectInquiryModal from "@/components/ProjectInquiryModal";

export default function HalflightHomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalScope, setModalScope] = useState<string | undefined>(undefined);
  const [activeProject, setActiveProject] = useState<RetreatProject | null>(
    null
  );

  const openInquiry = (scope?: string) => {
    setModalScope(scope);
    setModalOpen(true);
  };

  return (
    <SmoothScrollProvider>
      <Preloader />
      <Navbar onStartProject={() => openInquiry()} />

      <main className="relative w-full bg-[#0d0e0f]">
        {/* 1 — Pure Seamless Cinema Walkthrough (Approach -> Lounge -> Kitchen 0:09) */}
        <UnifiedWalkthroughSection onStartProject={() => openInquiry()} />

        {/* 2 — Warm Alabaster Scroll-Illuminated Studio Statement */}
        <StudioStatementSection />

        {/* 3 — Full-Bleed 3D Mouse-Depth Room with Scroll Zoom & Masked Reveal */}
        <SpotlightSection />

        {/* 4 — Effortless Museum Monograph Spread (Pure White) */}
        <RetreatsMonographSection onSelectProject={setActiveProject} />

        {/* 5 — Full-Bleed Quiet Daylight ↔ Halflight Drag Curtain */}
        <DaylightCurtainSection />

        {/* 6 — Sculptural Seamless 3D Isometric Cutaway (Process) */}
        <ProcessSection />

        {/* 7 — Pitch Black FIND-Style Cursor-Preview Services & Monograph Plates */}
        <ServicesSection onSelectService={(srv) => openInquiry(srv)} />
      </main>

      {/* 8 — Timeless Black Architectural Footer with Rising Wordmark */}
      <Footer onStartProject={() => openInquiry()} />

      <ProjectDossierDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onCommission={(scope) => openInquiry(scope)}
      />

      <ProjectInquiryModal
        open={modalOpen}
        initialScope={modalScope}
        onClose={() => setModalOpen(false)}
      />
    </SmoothScrollProvider>
  );
}
