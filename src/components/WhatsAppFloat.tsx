"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsappIcon } from "./SocialIcons";

interface WhatsAppFloatProps {
  isHidden?: boolean;
}

export default function WhatsAppFloat({ isHidden = false }: WhatsAppFloatProps) {
  if (isHidden) return null;

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${PERSONAL_INFO.name} on WhatsApp`}
      title={`Chat on WhatsApp (${PERSONAL_INFO.phoneFormatted})`}
      className="print:hidden fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 group flex items-center gap-0 hover:gap-2.5 focus-visible:gap-2.5 h-12 sm:h-13 px-3 sm:px-3.5 rounded-full bg-[#0d1118]/92 backdrop-blur-md border border-[#25D366]/45 hover:border-[#25D366] text-[#25D366] shadow-[0_10px_30px_-6px_rgba(0,0,0,0.75),0_0_20px_-8px_rgba(37,211,102,0.5)] hover:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.8),0_0_24px_-4px_rgba(37,211,102,0.65)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
    >
      <span className="relative flex items-center justify-center shrink-0">
        <WhatsappIcon className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
        <span
          className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#25D366] ring-2 ring-[#0d1118]"
          aria-hidden="true"
        />
      </span>
      <span className="hidden sm:inline-block max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold text-white group-hover:max-w-[140px] group-focus-visible:max-w-[140px] transition-all duration-300 ease-out">
        Chat on WhatsApp
      </span>
    </a>
  );
}
