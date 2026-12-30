"use client";

import React, { useState } from "react";
import { SKILLS_DATA } from "@/data/portfolioData";
import { Search, X } from "lucide-react";

export default function SkillsSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = SKILLS_DATA.map((cat, idx) => {
    const matchingSkills = cat.skills.filter(
      (s) =>
        !normalizedQuery ||
        s.name.toLowerCase().includes(normalizedQuery) ||
        s.detail.toLowerCase().includes(normalizedQuery) ||
        cat.category.toLowerCase().includes(normalizedQuery)
    );
    return {
      ...cat,
      indexLabel: String(idx + 1).padStart(2, "0"),
      skills: matchingSkills,
    };
  }).filter((cat) => cat.skills.length > 0);

  return (
    <section
      id="skills"
      className="cv-auto relative py-20 sm:py-28 lg:py-32 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-white/[0.08]">
          <div className="space-y-3 text-left">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f59b]">
              03 / Technical Stack
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-tight">
              Technical Expertise<span className="text-[#00f59b]">.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
              Core languages, frameworks, and tools used in production applications—organized by engineering layer.
            </p>
          </div>

          {/* Minimal Stack Filter Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter stack (e.g. Next.js, SQL)..."
              aria-label="Filter technologies"
              className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#0c0f15]/90 border border-white/[0.1] text-white text-sm sm:text-xs font-mono placeholder:text-zinc-500 focus:outline-none focus:border-white/30 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Clean 2-Column Editorial Hairline Ledger */}
        {filteredCategories.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 xl:gap-x-16">
            {filteredCategories.map((category) => (
              <div
                key={category.category}
                className="py-8 sm:py-10 border-b border-white/[0.08]"
              >
                {/* Category Heading */}
                <div className="flex items-baseline justify-between gap-4 pb-5 mb-2 border-b border-white/[0.08]">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-xs text-[#00f59b] tabular-nums shrink-0">
                      {category.indexLabel}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-white truncate">
                      {category.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 tabular-nums shrink-0">
                    {category.skills.length} items
                  </span>
                </div>

                {/* Hairline Skill Rows */}
                <ul className="divide-y divide-white/[0.05]">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                    >
                      <span className="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors shrink-0 sm:w-40">
                        {skill.name}
                      </span>
                      <span className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed sm:text-right">
                        {skill.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center space-y-2">
            <p className="text-sm text-zinc-300">
              No matching technologies for &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-xs font-mono text-[#00f59b] hover:underline cursor-pointer"
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
