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
    <html lang="pt-BR">
      <body className="bg-[#f8f3ed] text-[#2d241e] antialiased">
        {children}
      </body>
    </html>
  );
}