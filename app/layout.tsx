// src/app/layout.tsx
import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "../app/config/business";
import "./globals.css";
const SITE_URL = "https://giselelaser.vercel.app"; // Trocar para https://giselelaser.com.br quando registrar

const PAGE_TITLE = `${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.roleTitle} | ${BUSINESS_CONFIG.city}`;
const PAGE_DESCRIPTION = `Atendimento domiciliar (Home Care) em laserterapia em ${BUSINESS_CONFIG.city} (${BUSINESS_CONFIG.state}) com ${BUSINESS_CONFIG.professionalName} (${BUSINESS_CONFIG.coren}). Pós-cesárea, cicatrização de feridas e suporte ao bem-estar.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "laserterapia São Francisco do Sul",
    "enfermeira laserterapia SFS",
    "home care São Francisco do Sul",
    "laserterapia pós-cesárea",
    "cicatrização de feridas laserterapia",
    "Gisele Fabiane Zimmermann Custodio",
    "COREN-SC 709866-ENF",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: `${BUSINESS_CONFIG.brandName} — Laserterapia`,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "/gisele.jpg",
        width: 800,
        height: 1000,
        alt: `${BUSINESS_CONFIG.professionalName} — ${BUSINESS_CONFIG.roleTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/gisele.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-H57Z1QGJWB";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: `${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.roleTitle}`,
    description: PAGE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}/gisele.jpg`,
    telephone: "+55-47-98481-7720",
    areaServed: {
      "@type": "City",
      name: BUSINESS_CONFIG.city,
      addressRegion: BUSINESS_CONFIG.state,
      addressCountry: "BR",
    },
    founder: {
      "@type": "Person",
      name: BUSINESS_CONFIG.professionalName,
      jobTitle: BUSINESS_CONFIG.roleTitle,
      identifier: BUSINESS_CONFIG.coren,
    },
    sameAs: ["https://www.instagram.com/enfermeira.gisele.fzc/"],
  };

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { page_path: window.location.pathname });
        `,
              }}
            />
          </>
        )}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var saved = localStorage.getItem("gisele-laser-theme");
                  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
                  var dark = saved ? saved === "dark" : prefersDark;
                  var root = document.documentElement;
                  if (dark) {
                    root.classList.add("dark");
                    root.style.colorScheme = "dark";
                  } else {
                    root.classList.remove("dark");
                    root.style.colorScheme = "light";
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#f8f3ed] text-[#2d241e] dark:bg-[#14110f] dark:text-[#f5ede4] antialiased transition-colors">
        {children}
      </body>
    </html>
  );
}