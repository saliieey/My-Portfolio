"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Preloader from "@/components/Preloader";

// Lazy-load dialog modals so they are excluded from the critical first-paint bundle
const ResumeModal = dynamic(() => import("@/components/ResumeModal"), { ssr: false });
const DevTerminal = dynamic(() => import("@/components/DevTerminal"), { ssr: false });

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#07080b] text-[#f8fafc] selection:bg-[#00f59b] selection:text-[#07080b]">
      {/* Seamless Site-Wide Architectural Hairline Grid */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
      />

      {/* Premium Intro Preloader */}
      <Preloader />

      {/* Navigation Header */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Main Page Flow */}
      <main className="relative z-10 flex flex-col">
        {/* Cinematic Hero */}
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        {/* Selected Work Showcase (All 9 Projects) */}
        <ProjectsShowcase />

        {/* Career Timeline */}
        <ExperienceSection />

        {/* Technical Architecture & Capabilities */}
        <SkillsSection />

        {/* Developer Mindset & Narrative */}
        <AboutSection onOpenTerminal={() => setTerminalOpen(true)} />

        {/* Direct Contact & Final Impression */}
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating WhatsApp Contact Action */}
      <WhatsAppFloat isHidden={resumeOpen || terminalOpen} />

      {/* Modals & Dialogs */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <DevTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </div>
  );
}
