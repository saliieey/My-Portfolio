"use client";

import React, { useEffect, useState, memo } from "react";
import Image from "next/image";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { useLiveExperience } from "@/lib/useLiveExperience";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Terminal,
  Mail,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

interface HeroProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

interface SpotlightItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  stack: string;
  image: string;
  alt: string;
  live: string;
}

const SPOTLIGHT_PROJECTS: SpotlightItem[] = [
  {
    id: "maelstrom-frames",
    index: "01",
    title: "Maelstrom Frames",
    subtitle: "Editorial Photography Portfolio",
    stack: "Next.js · GSAP · Tailwind",
    image: "/projects/maelstrom-frames.png",
    alt: "Maelstrom Frames live website showcase",
    live: "https://maelstrom-frames.vercel.app/",
  },
  {
    id: "musicflow",
    index: "02",
    title: "MusicFlow",
    subtitle: "Full-Stack Streaming Platform",
    stack: "React · Node.js · PostgreSQL",
    image: "/projects/musicflow.png",
    alt: "MusicFlow music streaming application showcase",
    live: "https://musicflow-1.onrender.com/",
  },
  {
    id: "pikuboo",
    index: "03",
    title: "Pikuboo",
    subtitle: "Lightweight Web App",
    stack: "React · Vite · TypeScript",
    image: "/projects/pikuboo.png",
    alt: "Pikuboo live website showcase",
    live: "https://pikuboo-website.vercel.app/",
  },
];

// Memoized real-time IST clock to avoid re-rendering the hero every second
const LiveClock = memo(function LiveClock({ className = "" }: { className?: string }) {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setLocalTime("IST");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className={`tabular-nums ${className}`} suppressHydrationWarning>
      {localTime ? `${localTime} IST` : "IST (UTC+5:30)"}
    </span>
  );
});

export default function Hero({ onOpenResume, onOpenTerminal }: HeroProps) {
  const experience = useLiveExperience();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Subtle auto-rotation through real shipped projects (pauses on hover/focus)
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SPOTLIGHT_PROJECTS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeProject = SPOTLIGHT_PROJECTS[activeIndex];

  const scrollTo = (targetId: string) => {
    const el = document.querySelector(targetId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative flex flex-col justify-between bg-[#07080b] pt-24 sm:pt-28 lg:pt-32 overflow-hidden"
    >
      {/* Subtle architectural hairline columns + calm top vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 25%, #000 20%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 0%, rgba(255,255,255,0.055), transparent 72%)",
        }}
      />

      {/* Primary Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Editorial Identity & Calm Hierarchy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Mobile unified status + role badge (keeps mobile crisp & punchy with zero double-eyebrow clutter) */}
            <div className="inline-flex sm:hidden items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-sm mb-4">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f59b] opacity-65" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00f59b]" />
              </span>
              <span className="text-[11px] font-medium text-zinc-200 whitespace-nowrap">
                Available for work
              </span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#00f59b] whitespace-nowrap">
                Full-Stack Dev
              </span>
            </div>

            {/* Desktop/Tablet single calm status line (unchanged) */}
            <div className="hidden sm:flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-400 mb-7">
              <span className="inline-flex items-center gap-2 text-zinc-200">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f59b] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f59b]" />
                </span>
                <span>Available for full-time &amp; contract</span>
              </span>
              <span className="text-zinc-700">/</span>
              <span className="text-zinc-400">Kerala, India</span>
            </div>

            {/* Desktop/Tablet eyebrow role (unchanged) */}
            <p className="hidden sm:block font-mono text-[13px] uppercase tracking-[0.18em] text-[#00f59b] mb-4">
              Full-Stack Software Developer
            </p>

            {/* Primary Display Name — crisp, un-glowed, authoritative */}
            <h1 className="font-display text-[2.1rem] xs:text-[2.45rem] sm:text-6xl lg:text-[4.2rem] xl:text-[4.9rem] font-bold tracking-[-0.035em] text-white leading-[1.04]">
              Mohamed Salih
              <span className="text-zinc-400"> CK</span>
              <span className="text-[#00f59b]">.</span>
            </h1>

            {/* Focused value proposition */}
            <p className="mt-5 sm:mt-6 text-[15px] sm:text-[17px] lg:text-lg text-zinc-400 leading-[1.65] max-w-[54ch] font-normal">
              I design and engineer fast, production-grade web applications with{" "}
              <span className="text-zinc-200">React</span>,{" "}
              <span className="text-zinc-200">Next.js</span>, and{" "}
              <span className="text-zinc-200">Node.js</span>—turning complex product
              ideas into clean interfaces and reliable systems.
            </p>

            {/* Primary Actions — restrained to two buttons + quiet utility links */}
            <div className="mt-7 sm:mt-9 w-full sm:w-auto flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="flex-1 sm:flex-none px-5 sm:px-6 py-3 rounded-lg bg-white hover:bg-zinc-200 text-[#07080b] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>View Selected Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="flex-1 sm:flex-none px-5 sm:px-6 py-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] text-white font-medium text-sm border border-white/[0.12] hover:border-white/[0.24] transition-colors inline-flex items-center justify-center cursor-pointer whitespace-nowrap"
              >
                <span>Get in Touch</span>
              </button>

              <div className="w-full sm:w-auto flex items-center gap-5 pt-2 sm:pt-0 sm:pl-3">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#00f59b]" />
                  <span>Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex items-center gap-1.5 text-sm font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Open interactive developer console"
                >
                  <Terminal className="w-4 h-4 text-zinc-500" />
                  <span>Console</span>
                </button>
              </div>
            </div>

            {/* Quiet Direct Social Links */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-white/[0.07] w-full max-w-lg flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-[13px] text-zinc-400">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-mono text-xs"
                aria-label="Email Mohamed Salih"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Live Shipped Work Bento (Visible on Desktop, Tablet & Mobile) */}
          <div
            className="lg:col-span-5 w-full space-y-3"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Primary Interactive Product Showcase Card */}
            <div className="rounded-2xl border border-white/[0.1] bg-[#0c0f15] overflow-hidden shadow-[0_24px_70px_-28px_rgba(0,0,0,0.85)]">
              {/* Minimal Index Header */}
              <div className="px-4 py-3 border-b border-white/[0.07] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b]" />
                  <span>Selected Work</span>
                </div>

                {/* Switcher Tabs: 01 / 02 / 03 */}
                <div className="flex items-center gap-1" role="tablist" aria-label="Featured work spotlight">
                  {SPOTLIGHT_PROJECTS.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveIndex(idx)}
                        className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                          active
                            ? "bg-white text-[#07080b] font-semibold"
                            : "text-zinc-500 hover:text-zinc-200"
                        }`}
                      >
                        {item.index}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Real Shipped Project Preview Viewport (exact 16:9 to match captured screenshots with zero edge crop) */}
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="group relative block w-full aspect-video bg-[#090b10] overflow-hidden text-left cursor-pointer"
                aria-label={`View ${activeProject.title} in Selected Work`}
              >
                {SPOTLIGHT_PROJECTS.map((item, idx) => (
                  <Image
                    key={item.id}
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    loading="eager"
                    className={`object-cover object-top transition-opacity duration-500 ${
                      idx === activeIndex
                        ? "opacity-100 group-hover:scale-[1.02] transition-all duration-500"
                        : "opacity-0 pointer-events-none"
                    }`}
                  />
                ))}
                <div
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0c0f15]/90 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </button>

              {/* Card Metadata Footer */}
              <div className="px-4 py-3.5 flex items-center justify-between gap-3 border-t border-white/[0.07]">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {activeProject.title}
                  </p>
                  <p className="text-xs font-mono text-zinc-400 truncate mt-0.5">
                    {activeProject.stack}
                  </p>
                </div>

                <a
                  href={activeProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 w-9 h-9 rounded-lg bg-white/[0.04] hover:bg-white hover:text-[#07080b] border border-white/[0.1] hover:border-white text-zinc-300 flex items-center justify-center transition-colors"
                  aria-label={`Open live site for ${activeProject.title}`}
                  title={`Open ${activeProject.title}`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quiet Dual Bento Tiles (tablet/desktop; mobile uses clean bottom index) */}
            <div className="hidden sm:grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.08] bg-[#0c0f15]/80 px-4 py-3.5">
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-zinc-500">
                  Focus
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  Frontend &amp; APIs
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  UI systems to SQL
                </p>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#0c0f15]/80 px-4 py-3.5">
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-zinc-500">
                  Primary Stack
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  Next.js &amp; Node
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  TypeScript · Postgres
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Index Strip */}
      <div className="relative z-10 border-t border-white/[0.08] bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 text-center md:text-left">
            <div className="py-5 sm:py-6 px-3 md:pl-0 md:pr-6 border-r border-white/[0.06]">
              <div className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                {experience.label}
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-zinc-500 mt-0.5">
                Engineering Experience
              </div>
            </div>

            <div className="py-5 sm:py-6 px-3 md:px-6 md:border-r border-white/[0.06]">
              <div className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                9+ Apps
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-zinc-500 mt-0.5">
                Shipped to Production
              </div>
            </div>

            <div className="py-5 sm:py-6 px-3 md:px-6 border-t md:border-t-0 border-r border-white/[0.06]">
              <div className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                Full-Stack
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-zinc-500 mt-0.5">
                React · Node · Databases
              </div>
            </div>

            <div className="py-5 sm:py-6 px-3 md:px-6 border-t md:border-t-0 border-white/[0.06]">
              <div className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                Kerala, IN
              </div>
              <div className="text-[11px] sm:text-xs font-mono text-zinc-500 mt-0.5">
                <LiveClock />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
