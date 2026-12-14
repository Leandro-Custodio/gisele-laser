// src/app/layout.tsx
import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "../app/config/business";
import "./globals.css";

export const metadata: Metadata = {
  title: `${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.roleTitle} | ${BUSINESS_CONFIG.city}`,
  description: `Atendimento domiciliar (Home Care) em laserterapia em ${BUSINESS_CONFIG.city} (${BUSINESS_CONFIG.state}) com ${BUSINESS_CONFIG.professionalName} (${BUSINESS_CONFIG.coren}). Pós-cesárea, cicatrização de feridas e bem-estar.`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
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
      </head>
      <body className="bg-[#f8f3ed] text-[#2d241e] dark:bg-[#14110f] dark:text-[#f5ede4] antialiased transition-colors">
        {children}
      </body>
    </html>
  );
}