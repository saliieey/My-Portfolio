"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Layers } from "lucide-react";

interface ProjectAppPreviewProps {
  projectId: string;
  className?: string;
  isCompact?: boolean;
}

interface PreviewMeta {
  src: string;
  alt: string;
  objectPosition: "object-top" | "object-center";
  surfaceBg: string;
}

const PROJECT_PREVIEWS: Record<string, PreviewMeta> = {
  "maelstrom-frames": {
    src: "/projects/maelstrom-frames.png",
    alt: "Maelstrom Frames live website preview showing wedding photography and videography hero",
    objectPosition: "object-top",
    surfaceBg: "bg-[#1a1614]",
  },
  musicflow: {
    src: "/projects/musicflow.png",
    alt: "MusicFlow live web app preview showing Spotify-inspired streaming dashboard and trending tracks",
    objectPosition: "object-top",
    surfaceBg: "bg-[#121216]",
  },
  pikuboo: {
    src: "/projects/pikuboo.png",
    alt: "Pikuboo live website preview showing navigation, product showcase, and WhatsApp contact",
    objectPosition: "object-top",
    surfaceBg: "bg-[#f8f6ef]",
  },
  "investment-saas": {
    src: "/projects/investment-saas.png",
    alt: "Enterprise MERN Investment SaaS live preview showing secure dashboard sign-in screen",
    objectPosition: "object-center",
    surfaceBg: "bg-[#f4f6f9]",
  },
  nicorai: {
    src: "/projects/nicorai.png",
    alt: "NicorAI live platform preview showing AI chat assistant interface and navigation sidebar",
    objectPosition: "object-top",
    surfaceBg: "bg-[#ffffff]",
  },
  simpex: {
    src: "/projects/simpex.png",
    alt: "Simpex Services live website preview showing appliance repair hero and booking actions",
    objectPosition: "object-top",
    surfaceBg: "bg-[#f8fafc]",
  },
  "luxe-noir": {
    src: "/projects/luxe-noir.png",
    alt: "LUXE NOIR live showcase preview showing luxury dark gold editorial watch hero",
    objectPosition: "object-center",
    surfaceBg: "bg-[#0a0a0a]",
  },
  podnest: {
    src: "/projects/podnest.png",
    alt: "Podnest YouTube Agent live app preview showing YouTube script generator dashboard",
    objectPosition: "object-top",
    surfaceBg: "bg-[#111827]",
  },
  "maelstrom-website": {
    src: "/projects/maelstrom-website.png",
    alt: "Maelstrom Global live website preview showing neon B2B sales hero and floating navbar",
    objectPosition: "object-top",
    surfaceBg: "bg-[#070709]",
  },
};

export default function ProjectAppPreview({
  projectId,
  className = "",
  isCompact = false,
}: ProjectAppPreviewProps) {
  const [errored, setErrored] = useState(false);
  const meta = PROJECT_PREVIEWS[projectId];

  if (!meta || errored) {
    return (
      <div
        className={`relative w-full h-full bg-[#0a0d14] text-white flex flex-col items-center justify-center gap-2 p-4 ${className}`}
      >
        <div className="w-10 h-10 rounded-xl bg-[#00f59b]/10 border border-[#00f59b]/25 flex items-center justify-center text-[#00f59b]">
          <Layers className="w-5 h-5" />
        </div>
        <span className="text-xs font-mono text-gray-400">Preview unavailable</span>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${meta.surfaceBg} ${className}`}
    >
      <Image
        src={meta.src}
        alt={meta.alt}
        fill
        sizes={
          isCompact
            ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            : "(max-width: 1024px) 100vw, 58vw"
        }
        loading={isCompact ? "lazy" : "eager"}
        onError={() => setErrored(true)}
        className={`object-cover ${meta.objectPosition}`}
      />
    </div>
  );
}
