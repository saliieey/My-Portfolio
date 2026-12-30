"use client";

import React, { useState, useEffect } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { 
  FileText, 
  Menu, 
  X, 
  Terminal, 
  ArrowUpRight, 
  Mail
} from "lucide-react";
import { LinkedinIcon, GithubIcon, WhatsappIcon } from "./SocialIcons";
import { getWhatsAppUrl } from "@/lib/whatsapp";

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

const NAV_LINKS = [
  { name: "Work", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenResume, onOpenTerminal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Active section detection
      const scrollPos = window.scrollY + 200;
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href) as HTMLElement | null;
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(link.href);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-[#07080b]/85 backdrop-blur-xl border-white/[0.09] py-3"
            : "bg-[#07080b]/45 backdrop-blur-md border-white/[0.05] py-3.5 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo & Identity */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "#hero")}
            className="group flex items-center gap-3 text-white shrink-0 transition-opacity hover:opacity-90"
            aria-label="Mohamed Salih CK - Homepage"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-[#0c0f15] border border-white/[0.12] group-hover:border-white/[0.25] transition-colors shrink-0">
              <span className="font-mono text-xs font-bold text-white">
                MS
              </span>
              <span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#00f59b] ring-2 ring-[#07080b]"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight text-white whitespace-nowrap">
                {PERSONAL_INFO.name}
              </span>
              <span className="hidden lg:inline-block text-[10px] font-mono text-zinc-500 whitespace-nowrap">
                Full-Stack Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links — calm unboxed editorial links */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-[11px] h-[1.5px] bg-[#00f59b]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions: Quiet Console + Crisp White Resume CTA */}
          <div className="hidden md:flex items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              title="Open Interactive Terminal"
            >
              <Terminal className="w-3.5 h-3.5 text-zinc-500" />
              <span className="hidden lg:inline">Console</span>
            </button>

            <span className="h-4 w-px bg-white/[0.1]" aria-hidden="true" />

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-zinc-200 text-[#07080b] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              aria-label="View Curriculum Vitae"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu & Terminal Triggers */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onOpenTerminal}
              className="p-2 text-zinc-300 hover:text-white bg-white/[0.04] border border-white/[0.1] rounded-lg transition-colors cursor-pointer"
              aria-label="Open Terminal"
            >
              <Terminal className="w-4 h-4 text-[#00f59b]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-white bg-white/[0.04] border border-white/[0.1] rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Editorial Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[60] h-[100dvh] bg-[#07080b] flex flex-col px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:hidden overflow-hidden"
        >
          {/* Matching Architectural Hairline Grid */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.022) 1px, transparent 1px)",
              backgroundSize: "88px 88px",
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between pb-5 border-b border-white/[0.08]">
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, "#hero")}
              className="flex items-center gap-3 text-white"
            >
              <div className="relative w-9 h-9 rounded-xl bg-[#0c0f15] border border-white/[0.12] flex items-center justify-center font-mono text-xs font-bold text-white">
                <span>MS</span>
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#00f59b] ring-2 ring-[#07080b]" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-semibold tracking-tight text-white">
                  {PERSONAL_INFO.name}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-500">
                  Navigation
                </span>
              </div>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-9 h-9 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Hairline Editorial Navigation Index */}
          <nav
            className="relative z-10 flex-1 flex flex-col justify-center overflow-y-auto"
            aria-label="Mobile Navigation"
          >
            <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.href;
                const indexLabel = String(idx + 1).padStart(2, "0");
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="group flex items-center justify-between py-4 transition-colors"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? "text-[#00f59b]" : "text-zinc-600 group-hover:text-zinc-400"
                        }`}
                      >
                        {indexLabel}
                      </span>
                      <span
                        className={`font-display text-[1.75rem] font-semibold tracking-[-0.03em] leading-none transition-colors ${
                          isActive ? "text-white" : "text-zinc-300 group-hover:text-white"
                        }`}
                      >
                        {link.name}
                      </span>
                      {isActive && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#00f59b] self-center"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <ArrowUpRight
                      className={`w-4.5 h-4.5 transition-all ${
                        isActive
                          ? "text-[#00f59b]"
                          : "text-zinc-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      }`}
                    />
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Actions & Direct Profiles */}
          <div className="relative z-10 pt-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="py-3 px-4 rounded-lg bg-white hover:bg-zinc-200 text-[#07080b] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Resume</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
                className="py-3 px-4 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.12] text-white font-mono text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[#00f59b]" />
                <span>Console</span>
              </button>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2 text-zinc-400">
              <div className="flex items-center gap-4">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                  aria-label="WhatsApp"
                >
                  <WhatsappIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="hover:text-white transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <span className="font-mono text-[10px] text-zinc-500">
                Kerala, IN
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
