"use client";

import React, { useEffect, useRef, useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

type Phase = "loading" | "exiting" | "done";

const getStatusLabel = (progress: number): string => {
  if (progress < 35) return "Initializing workspace";
  if (progress < 70) return "Loading modules";
  if (progress < 96) return "Preparing showcase";
  return "Ready";
};

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const isLoadedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    // Lock scroll while the intro curtain is active
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const unlockScroll = () => {
      document.documentElement.style.overflow = prevOverflow;
    };

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timersRef.current.push(id);
      return id;
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      schedule(() => {
        setProgress(100);
        setPhase("exiting");
        unlockScroll();
      }, 60);
      schedule(() => setPhase("done"), 300);

      return () => {
        unlockScroll();
        timersRef.current.forEach(clearTimeout);
        timersRef.current = [];
      };
    }

    // Track actual document load so we never stall unnecessarily
    const markLoaded = () => {
      isLoadedRef.current = true;
    };
    if (document.readyState === "complete") {
      markLoaded();
    } else {
      window.addEventListener("load", markLoaded, { once: true });
    }

    // Hard safety cap so slow third-party resources never trap visitors
    const safetyCapId = schedule(markLoaded, 2600);

    let rafId = 0;
    const startTime = performance.now();
    const minDuration = 1350; // Deliberate, refined cadence (neither jarring nor slow)
    let completed = false;
    let lastRendered = -1;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const normalized = Math.min(elapsed / minDuration, 1);
      // Smooth cubic ease-out curve for calm, weighted motion
      const eased = 1 - Math.pow(1 - normalized, 3);

      // Hold gently at 92% only if document.load hasn't fired yet (up to safetyCapId)
      const ceiling = isLoadedRef.current ? 100 : 92;
      const nextValue = Math.min(ceiling, Math.round(eased * 100));

      if (nextValue !== lastRendered) {
        lastRendered = nextValue;
        setProgress(nextValue);
      }

      if (nextValue >= 100 && normalized >= 1 && !completed) {
        completed = true;
        // Brief confident pause at 100% before lifting the curtain
        schedule(() => {
          setPhase("exiting");
          unlockScroll();
        }, 200);
        // Unmount completely after the 720ms GPU curtain wipe completes
        schedule(() => {
          setPhase("done");
        }, 950);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyCapId);
      window.removeEventListener("load", markLoaded);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      unlockScroll();
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";
  const formattedProgress = String(progress).padStart(2, "0");

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`print:hidden fixed inset-0 z-[200] flex flex-col justify-between bg-[#07080b] h-[100dvh] w-full px-7 sm:px-11 py-7 sm:py-9 select-none overflow-hidden transition-transform duration-[720ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
        isExiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      {/* Subtle Architectural Dot Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, #000 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, #000 20%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Restrained Ambient Lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(0,245,155,0.09) 0%, rgba(56,189,248,0.04) 26%, transparent 58%)",
        }}
        aria-hidden="true"
      />

      {/* Architectural Corner Hairline Marks */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5" aria-hidden="true">
        <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-white/15" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-white/15" />
        <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-white/15" />
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-white/15" />
      </div>

      {/* Top Metadata Strip */}
      <div
        className={`relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-gray-500 transition-all duration-300 ${
          isExiting ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
        }`}
      >
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] shadow-[0_0_8px_#00f59b]" />
          <span>MS // Portfolio</span>
        </span>
        <span className="text-gray-500">Full-Stack Engineer</span>
      </div>

      {/* Centerpiece Identity & Precision Hairline Progress */}
      <div
        className={`relative z-10 flex flex-col items-center text-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isExiting
            ? "opacity-0 -translate-y-6 scale-[0.98]"
            : "opacity-100 translate-y-0 scale-100"
        }`}
      >
        {/* Self-drawing Monogram Mark */}
        <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] mb-5 sm:mb-6 flex items-center justify-center">
          <svg
            viewBox="0 0 68 68"
            className="absolute inset-0 w-full h-full"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ms-preloader-grad" x1="0" y1="0" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00f59b" />
                <stop offset="55%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#00f59b" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            <rect
              x="2"
              y="2"
              width="64"
              height="64"
              rx="16"
              fill="#0c1018"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
            <rect
              x="2"
              y="2"
              width="64"
              height="64"
              rx="16"
              pathLength={100}
              stroke="url(#ms-preloader-grad)"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="preloader-stroke"
            />
          </svg>
          <span className="relative font-display text-lg sm:text-xl font-bold tracking-tight text-white">
            MS
          </span>
        </div>

        {/* Masked Name Reveal */}
        <div className="overflow-hidden">
          <div className="preloader-rise font-display text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            {PERSONAL_INFO.name}
          </div>
        </div>

        <p className="preloader-fade-delayed mt-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
          Building Polished Web Systems
        </p>

        {/* Minimal 1px Precision Progress Rail */}
        <div className="preloader-fade-delayed mt-7 sm:mt-8 w-44 sm:w-56">
          <div className="relative h-[2px] w-full rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#00f59b] via-[#38bdf8] to-[#00f59b] shadow-[0_0_12px_rgba(0,245,155,0.6)] transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Status & Tabular Percentage */}
      <div
        className={`relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.14em] transition-all duration-300 ${
          isExiting ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
        }`}
      >
        <span className="uppercase text-gray-400">
          <span className="text-[#00f59b] mr-1.5">›</span>
          {getStatusLabel(progress)}
        </span>
        <span className="tabular-nums font-semibold text-white text-xs sm:text-sm tracking-wider">
          {formattedProgress}
          <span className="text-[#00f59b] ml-0.5">%</span>
        </span>
      </div>

      {/* Razor-thin Emerald Trailing Edge for Curtain Reveal */}
      <div
        className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f59b] to-transparent opacity-80 pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}
