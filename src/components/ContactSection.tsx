"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import {
  Copy,
  Check,
  Send,
  FileText,
  ExternalLink,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import { LinkedinIcon, GithubIcon, WhatsappIcon } from "./SocialIcons";
import { getWhatsAppUrl } from "@/lib/whatsapp";

interface ContactSectionProps {
  onOpenResume: () => void;
}

export default function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data: { error?: string } = await response.json().catch(() => ({}));

      if (!response.ok) {
        setSubmitError(
          data.error ||
            "Could not send your message right now. Please try again or email me directly."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        "Network error while sending your message. Please check your connection or email me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 lg:py-32 border-t border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="pb-10 sm:pb-12 border-b border-white/[0.08] space-y-3 text-center sm:text-left">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00f59b]">
            05 / Contact
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white leading-tight">
            Let&apos;s Build Together<span className="text-[#00f59b]">.</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto sm:mx-0 leading-relaxed">
            Available for full-time engineering roles, high-impact contract projects, and technical collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-10 sm:pt-12 items-start">
          {/* Left Column: Clean Hairline Direct Channels */}
          <div className="lg:col-span-5 divide-y divide-white/[0.08] text-center sm:text-left">
            {/* Direct Email */}
            <div className="pb-7 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                Email
              </p>
              <p className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight select-all break-all">
                {PERSONAL_INFO.email}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/[0.22] text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#00f59b]" />
                      <span className="text-[#00f59b]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/[0.08] hover:border-white/[0.2] text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  <span>Mail app</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Direct Phone & WhatsApp */}
            <div className="py-7 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
              <div className="min-w-0 space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 whitespace-nowrap">
                  <span className="sm:hidden">Phone / WhatsApp</span>
                  <span className="hidden sm:inline">Direct Phone / WhatsApp</span>
                </p>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="block font-display text-lg font-semibold text-white hover:text-[#00f59b] transition-colors whitespace-nowrap"
                >
                  {PERSONAL_INFO.phoneFormatted}
                </a>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${PERSONAL_INFO.name} on WhatsApp`}
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 hover:border-[#25D366]/55 text-[#25D366] text-xs font-semibold transition-colors"
              >
                <WhatsappIcon className="w-4 h-4" />
                <span>Chat</span>
              </a>
            </div>

            {/* Location & Timezone */}
            <div className="py-7 space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                Location
              </p>
              <p className="text-base font-medium text-white">
                {PERSONAL_INFO.location}
              </p>
              <p className="text-xs font-mono text-zinc-500">
                {PERSONAL_INFO.timezone}
              </p>
            </div>

            {/* Profiles & Resume */}
            <div className="pt-7 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                Profiles &amp; Résumé
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2.5 text-sm text-zinc-300">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4 text-zinc-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4 text-zinc-400" />
                  <span>LinkedIn</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 text-[#00f59b] hover:text-white transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View CV</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Matte Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0c0f15]/90 border border-white/[0.09] p-6 sm:p-8 lg:p-10">
            <div className="space-y-1.5 mb-7 text-center sm:text-left">
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                Hiring, contract scope, or technical inquiry—replies go straight to your inbox.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-xl bg-[#00f59b]/[0.06] border border-[#00f59b]/25 text-center space-y-4">
                <div className="w-11 h-11 rounded-full bg-[#00f59b]/15 text-[#00f59b] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base sm:text-lg font-semibold text-white">
                    Message sent successfully
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
                    Thank you for reaching out, {formData.name || "friend"}. I&apos;ll review your note and reply promptly.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitError(null);
                      setFormData({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                        botcheck: "",
                      });
                    }}
                    className="px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    Send another note
                  </button>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                      formData.subject || "Follow-up"
                    )}`}
                    className="px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 text-[#07080b] text-xs font-semibold transition-colors"
                  >
                    Open in Mail app
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Hidden honeypot field to block automated spam */}
                <input
                  type="text"
                  name="botcheck"
                  value={formData.botcheck}
                  onChange={(e) => setFormData({ ...formData, botcheck: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-xs sm:text-sm text-rose-200"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p>{submitError}</p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                          formData.subject || "Portfolio Inquiry"
                        )}&body=${encodeURIComponent(
                          `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
                        )}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#00f59b] hover:underline"
                      >
                        <span>Open in Mail app instead</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="block text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400"
                    >
                      Name <span className="text-[#00f59b]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#07080b]/80 border border-white/[0.1] text-white text-base sm:text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/35 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400"
                    >
                      Email <span className="text-[#00f59b]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#07080b]/80 border border-white/[0.1] text-white text-base sm:text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/35 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400"
                  >
                    Subject <span className="text-[#00f59b]">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Engineering role / Project inquiry"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#07080b]/80 border border-white/[0.1] text-white text-base sm:text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/35 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400"
                  >
                    Message <span className="text-[#00f59b]">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your team, scope, or timeline..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#07080b]/80 border border-white/[0.1] text-white text-base sm:text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/35 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-6 rounded-lg bg-white hover:bg-zinc-200 text-[#07080b] font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
