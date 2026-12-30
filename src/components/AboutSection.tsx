"use client";

import React from "react";
import { PERSONAL_INFO, PHILOSOPHY_PILLARS } from "@/data/portfolioData";
import { useLiveExperience } from "@/lib/useLiveExperience";
import { Terminal, ArrowUpRight } from "lucide-react";

interface AboutSectionProps {
  onOpenTerminal: () => void;
}

export default function AboutSection({ onOpenTerminal }: AboutSectionProps) {
  const experience = useLiveExperience();

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-32 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="pb-10 sm:pb-12 border-b border-white/[0.08] space-y-3 text-left">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f59b]">
            04 / About &amp; Approach
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-tight">
            Engineering Mindset<span className="text-[#00f59b]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            A pragmatic approach to software development focused on clean abstractions, performance, and measurable product outcomes.
          </p>
        </div>

        {/* 12-Column Asymmetric Editorial Narrative & Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-10 sm:pt-12 items-start">
          {/* Left Column: Calm Editorial Bio */}
          <div className="lg:col-span-7 space-y-6">
            {/* Compact Identity Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-400">
              <span className="text-zinc-200 font-medium">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-zinc-700" aria-hidden="true">/</span>
              <span>Kerala, India</span>
              <span className="hidden sm:inline text-zinc-700" aria-hidden="true">/</span>
              <span className="inline-flex items-center gap-1.5 text-[#00f59b]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b]" />
                <span>Available globally</span>
              </span>
            </div>

            {/* Bio Paragraphs */}
            <div className="space-y-5 max-w-[64ch]">
              {PERSONAL_INFO.bio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "text-base sm:text-xl text-white font-medium leading-[1.6] tracking-[-0.01em]"
                      : "text-sm sm:text-[15px] text-zinc-400 leading-[1.7]"
                  }
                >
                  {idx === 0
                    ? paragraph.replace(/[\d.]+\+?\s+years/i, experience.lower)
                    : paragraph}
                </p>
              ))}
            </div>

            {/* Target Roles Hairline Strip */}
            <div className="pt-6 border-t border-white/[0.08] space-y-2 max-w-[64ch]">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                Target Roles &amp; Availability
              </p>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {PERSONAL_INFO.targetRoles}
              </p>
            </div>

            {/* Dev Terminal Interactive Action (single-line safe on mobile) */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-center sm:text-left max-w-[64ch]">
              <span className="text-xs font-mono text-zinc-500">
                Prefer a CLI interface?
              </span>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.12] hover:border-white/[0.24] text-xs font-mono text-white whitespace-nowrap transition-colors cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[#00f59b] shrink-0" />
                <span>Open Dev Terminal</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
              </button>
            </div>
          </div>

          {/* Right Column: Clean Hairline Principles List */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 pb-4 border-b border-white/[0.08] text-center sm:text-left">
              Engineering Principles
            </p>

            <div className="divide-y divide-white/[0.08]">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                <div key={pillar.title} className="group py-6 space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-[#00f59b] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-semibold tracking-[-0.015em] text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                        {pillar.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="text-[13px] sm:text-sm text-zinc-400 leading-relaxed pl-7">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
