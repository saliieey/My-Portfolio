import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PERSONAL_INFO } from "@/data/portfolioData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const ogImageUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/og-image.png?v=2`
  : "https://mohamedsalihportfolio.vercel.app/og-image.png?v=2";

export const metadata: Metadata = {
  title: `${PERSONAL_INFO.name} — Full-Stack Software Developer Portfolio`,
  description:
    "Full-stack software developer specializing in high-performance web applications with React, Next.js, Node.js, Express, MongoDB, and PostgreSQL.",
  keywords: [
    "Mohamed Salih CK",
    "Mohamed Salih",
    "Full-Stack Developer",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Kerala Software Developer",
    "TypeScript Portfolio"
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.canonicalUrl }],
  creator: PERSONAL_INFO.name,
  metadataBase: new URL(PERSONAL_INFO.canonicalUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PERSONAL_INFO.canonicalUrl,
    title: `${PERSONAL_INFO.name} — Full-Stack Software Developer`,
    description:
      "Full-stack developer portfolio featuring enterprise MERN SaaS apps, React streaming platforms, and responsive Next.js architectures.",
    siteName: `${PERSONAL_INFO.name} Portfolio`,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${PERSONAL_INFO.name} — Full-Stack Software Developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSONAL_INFO.name} — Full-Stack Software Developer`,
    description:
      "Full-stack software developer portfolio featuring React, Next.js, Node.js, and database engineering.",
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#07080b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${PERSONAL_INFO.canonicalUrl}/#person`,
        name: PERSONAL_INFO.name,
        jobTitle: PERSONAL_INFO.title,
        url: PERSONAL_INFO.canonicalUrl,
        email: `mailto:${PERSONAL_INFO.email}`,
        telephone: PERSONAL_INFO.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Malappuram",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        sameAs: [
          PERSONAL_INFO.github,
          PERSONAL_INFO.linkedin,
          PERSONAL_INFO.livePortfolioUrl,
        ],
        knowsAbout: [
          "React.js",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Node.js",
          "Express.js",
          "MongoDB",
          "PostgreSQL",
          "Tailwind CSS",
          "RESTful APIs",
          "Full-Stack Development",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${PERSONAL_INFO.canonicalUrl}/#website`,
        name: `${PERSONAL_INFO.name} Portfolio`,
        url: PERSONAL_INFO.canonicalUrl,
        inLanguage: "en-US",
        publisher: { "@id": `${PERSONAL_INFO.canonicalUrl}/#person` },
      },
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@700;800;900&family=Space+Grotesk:wght@600;700&display=swap"
          rel="stylesheet"
        />
        {/* Anti-extension hydration mismatch protection: intercepts fdprocessedid injected by password managers before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  if (typeof Element !== 'undefined' && Element.prototype) {
                    var origSet = Element.prototype.setAttribute;
                    Element.prototype.setAttribute = function(k, v) {
                      if (k === 'fdprocessedid') return;
                      return origSet.apply(this, arguments);
                    };
                  }
                  var strip = function(el) {
                    if (el && el.removeAttribute) {
                      try { el.removeAttribute('fdprocessedid'); } catch(e) {}
                    }
                  };
                  if (typeof MutationObserver !== 'undefined' && document.documentElement) {
                    var observer = new MutationObserver(function(muts) {
                      for (var i = 0; i < muts.length; i++) {
                        var m = muts[i];
                        if (m.type === 'attributes' && m.attributeName === 'fdprocessedid') {
                          strip(m.target);
                        } else if (m.type === 'childList') {
                          for (var j = 0; j < m.addedNodes.length; j++) {
                            var n = m.addedNodes[j];
                            if (n.nodeType === 1) {
                              strip(n);
                              if (n.querySelectorAll) {
                                var children = n.querySelectorAll('[fdprocessedid]');
                                for (var k = 0; k < children.length; k++) strip(children[k]);
                              }
                            }
                          }
                        }
                      }
                    });
                    observer.observe(document.documentElement, {
                      attributes: true,
                      childList: true,
                      subtree: true,
                      attributeFilter: ['fdprocessedid']
                    });
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} font-sans bg-[#07080b] text-[#f8fafc] min-h-screen selection:bg-[#00f59b] selection:text-[#07080b]`}
      >
        {children}
      </body>
    </html>
  );
}
