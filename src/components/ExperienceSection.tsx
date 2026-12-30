"use client";

import React from "react";
import { WORK_EXPERIENCE } from "@/data/portfolioData";
import { useLiveExperience } from "@/lib/useLiveExperience";

export default function ExperienceSection() {
  const experience = useLiveExperience();

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 lg:py-32 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-white/[0.08]">
          <div className="space-y-3 text-left">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f59b]">
              02 / Career Timeline
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-tight">
              Work Experience<span className="text-[#00f59b]">.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
              {experience.lower} of shipped software engineering across AI platforms,
              production client websites, and full-stack SaaS applications.
            </p>
          </div>

          {/* Quiet Summary Index */}
          <div className="hidden md:flex items-center gap-8 shrink-0 pb-1">
            <div>
              <div className="font-display text-2xl font-bold text-white tracking-tight">
                {experience.label}
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-zinc-500 mt-0.5">
                Total Tenure
              </div>
            </div>
            <div className="h-9 w-px bg-white/[0.08]" aria-hidden="true" />
            <div>
              <div className="font-display text-2xl font-bold text-white tracking-tight">
                {WORK_EXPERIENCE.length} Roles
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-zinc-500 mt-0.5">
                2023 – Present
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Career Ledger */}
        <div className="divide-y divide-white/[0.08]">
          {WORK_EXPERIENCE.map((exp, idx) => {
            const isCurrent = exp.period.toLowerCase().includes("present");
            const indexLabel = String(WORK_EXPERIENCE.length - idx).padStart(2, "0");

            return (
              <article
                key={exp.id}
                className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 lg:gap-12 py-8 sm:py-10 lg:py-12 transition-colors hover:bg-white/[0.015] -mx-5 sm:-mx-6 lg:-mx-8 px-5 sm:px-6 lg:px-8"
              >
                {/* Left Column: Index, Dates, Type & Location */}
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-zinc-600 tabular-nums shrink-0">
                    {indexLabel}
                  </span>
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="font-mono text-xs sm:text-[13px] text-zinc-200 font-medium tabular-nums">
                        {exp.period}
                      </span>
                      {isCurrent && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#00f59b]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b]" />
                          <span>Current</span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-500">
                      <span>{exp.type}</span>
                      <span className="text-zinc-700" aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Role, Company, Summary, Responsibilities & Stack */}
                <div className="md:col-span-8 space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-[1.15rem] sm:text-[1.45rem] font-semibold tracking-[-0.02em] text-white group-hover:text-white transition-colors leading-snug">
                      {exp.title}
                    </h3>
                    <p className="text-sm font-medium text-zinc-400">
                      {exp.company}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-zinc-300/90 leading-relaxed max-w-[68ch]">
                    {exp.summary}
                  </p>

                  {/* Minimal Hairline Bullet List */}
                  <ul className="space-y-2 pt-1 max-w-[68ch]">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-3 text-[13px] sm:text-sm text-zinc-400 leading-relaxed"
                      >
                        <span
                          className="mt-[0.65em] w-2.5 h-px bg-zinc-600 group-hover:bg-[#00f59b] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Restrained Tech Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md bg-white/[0.025] border border-white/[0.07] text-[11px] font-mono text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
