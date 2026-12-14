// src/app/page.tsx
import React from "react";
import Image from "next/image";
import { BUSINESS_CONFIG } from "../app/config/business";
import { FAQ_ITEMS, PILLARS } from "../app/data/careServices";
import { WhatsAppDirectButton } from "../app/components/WhatsAppDirectButton";
import { CareServicesSection } from "../app/components/CareServicesSection";
import { InstagramSpotlightSection } from "../app/components/InstagramSpotlightSection";
import { SchedulingPreferenceSection } from "../app/components/SchedulingPreferenceSection";
import { FloatingWhatsAppButton } from "../app/components/FloatingWhatsAppButton";
import { ThemeToggle } from "../app/components/ThemeToggle";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f3ed] text-[#2d241e] dark:bg-[#14110f] dark:text-[#f5ede4] transition-colors">
      {/* Header com botão de alternância de tema */}
      <header className="sticky top-0 z-30 bg-[#f8f3ed]/95 dark:bg-[#14110f]/95 backdrop-blur border-b border-[#e6dcd2] dark:border-[#2c2520]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="font-serif text-lg font-semibold text-[#2d241e] dark:text-[#f5ede4]">
              {BUSINESS_CONFIG.brandName}
            </span>
            <span className="hidden sm:inline text-xs text-[#6b5d53] dark:text-[#b8a99e] ml-2">
              • {BUSINESS_CONFIG.coren}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <nav className="hidden md:flex items-center gap-5 text-sm text-[#2d241e] dark:text-[#e7ddd3]">
              <a
                href="#sobre"
                className="hover:text-[#9e6452] dark:hover:text-[#d99e8b]"
              >
                Sobre
              </a>
              <a
                href="#cuidados"
                className="hover:text-[#9e6452] dark:hover:text-[#d99e8b]"
              >
                Cuidados
              </a>
              <a
                href="#instagram"
                className="hover:text-[#9e6452] dark:hover:text-[#d99e8b]"
              >
                Instagram
              </a>
              <a
                href="#agendar"
                className="hover:text-[#9e6452] dark:hover:text-[#d99e8b]"
              >
                Agendar
              </a>
            </nav>

            <ThemeToggle />

            <a
              href="#agendar"
              className="rounded-full bg-[#b57c6a] text-white px-3.5 py-2 text-xs sm:text-sm font-semibold hover:bg-[#9d6554] dark:bg-[#c68875] dark:text-[#161210] dark:hover:bg-[#d39683]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[#556b2f] dark:text-[#9cb374] mb-3">
            Atendimento Domiciliar (Home Care) • {BUSINESS_CONFIG.city} -{" "}
            {BUSINESS_CONFIG.state}
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif text-[#2d241e] dark:text-[#f5ede4] max-w-3xl leading-tight mb-3">
            Cuidado especializado em laserterapia no conforto do seu lar.
          </h1>
          <p className="italic font-serif text-xl text-[#9e6452] dark:text-[#df9f8b] mb-5">
            &ldquo;{BUSINESS_CONFIG.tagline}&rdquo;
          </p>
          <p className="text-base sm:text-lg text-[#4a3f37] dark:text-[#cfc2b8] max-w-2xl leading-relaxed mb-8">
            Com{" "}
            <strong className="text-[#2d241e] dark:text-[#f5ede4]">
              {BUSINESS_CONFIG.professionalName}
            </strong>{" "}
            ({BUSINESS_CONFIG.coren}), enfermeira especialista em laserterapia.
            Cuidado seguro, acolhedor e baseado em evidências, com avaliação
            individualizada em {BUSINESS_CONFIG.city}.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 mb-12">
            <WhatsAppDirectButton
              label="Falar no WhatsApp Agora"
              className="bg-[#b57c6a] text-white hover:bg-[#9d6554] dark:bg-[#c68875] dark:text-[#161210] dark:hover:bg-[#d39683] focus:ring-[#b57c6a]"
            />
            <a
              href="#agendar"
              className="inline-flex items-center justify-center rounded-full border border-[#2f4528] text-[#2f4528] hover:bg-[#2f4528]/5 dark:border-[#8fa868] dark:text-[#b7cf8e] dark:hover:bg-[#8fa868]/10 px-6 py-3.5 text-sm font-semibold transition"
            >
              Escolher Horário de Preferência
            </a>
          </div>

          {/* Pilares */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#e6dcd2] dark:border-[#332b26] bg-[#fffdf9] dark:bg-[#1d1815] p-4"
              >
                <h2 className="font-serif font-semibold text-[#2d241e] dark:text-[#f5ede4] mb-1">
                  {pillar.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#5c4f46] dark:text-[#c4b6ab]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sobre a Gisele */}
        <section
          id="sobre"
          className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#e6dcd2] dark:border-[#2c2520]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] rounded-2xl border border-[#dccbc0] dark:border-[#3c322c] bg-[#efe5da] dark:bg-[#211b17] flex flex-col items-center justify-center p-6 text-center">
                <Image
                  src="/gisele.jpg"
                  alt={BUSINESS_CONFIG.professionalName}
                  width={800}
                  height={1000}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[4/5] w-full rounded-2xl border border-[#dccbc0] dark:border-[#3c322c] bg-[#efe5da] object-cover mb-3"
                />
                <p className="font-serif text-xl text-[#2d241e] dark:text-[#f5ede4] mb-1">
                  {BUSINESS_CONFIG.professionalName}
                </p>
                <p className="text-xs font-semibold text-[#556b2f] dark:text-[#9cb374]">
                  {BUSINESS_CONFIG.coren} • Ativo
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#556b2f] dark:text-[#9cb374]">
                Sobre a Especialista
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#2d241e] dark:text-[#f5ede4]">
                Enfermagem com propósito, ciência e olhar humano.
              </h2>
              <p className="text-[#4a3f37] dark:text-[#cfc2b8] leading-relaxed">
                Sou {BUSINESS_CONFIG.professionalName} ({BUSINESS_CONFIG.coren}),{" "}
                {BUSINESS_CONFIG.roleTitle.toLowerCase()}, dedicada ao
                atendimento domiciliar (Home Care) em {BUSINESS_CONFIG.city}.
                Cada atendimento parte de uma avaliação individualizada, com
                respeito ao tempo e às necessidades de cada pessoa.
              </p>
              <p className="text-[#4a3f37] dark:text-[#cfc2b8] leading-relaxed">
                {BUSINESS_CONFIG.clinicFutureNote}
              </p>
            </div>
          </div>
        </section>

        {/* Áreas de Cuidado */}
        <CareServicesSection />

        {/* Ponte com Instagram @enfermeira.gisele.fzc */}
        <InstagramSpotlightSection />

        {/* Contato Direto + Preferência de Horário */}
        <SchedulingPreferenceSection />

        {/* FAQ */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-[#e6dcd2] dark:border-[#2c2520]">
          <h2 className="text-2xl sm:text-3xl font-serif text-[#2d241e] dark:text-[#f5ede4] mb-6">
            Dúvidas frequentes
          </h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-[#e6dcd2] dark:border-[#332b26] bg-[#fffdf9] dark:bg-[#1d1815] p-5"
              >
                <h3 className="font-semibold text-[#2d241e] dark:text-[#f5ede4] mb-1.5">
                  {item.question}
                </h3>
                <p className="text-sm text-[#4a3f37] dark:text-[#cfc2b8] leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer (com espaço extra no mobile para o botão flutuante) */}
      <footer className="border-t border-[#e6dcd2] dark:border-[#2c2520] bg-[#fffdf9] dark:bg-[#191412] pt-8 pb-20 md:pb-8 px-4 sm:px-6 lg:px-8 text-xs text-[#5c4f46] dark:text-[#b8a99e]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <div className="space-y-1">
            <p className="font-semibold text-[#2d241e] dark:text-[#f5ede4]">
              {BUSINESS_CONFIG.professionalName} • {BUSINESS_CONFIG.coren}
            </p>
            <p>
              Home Care em {BUSINESS_CONFIG.city} - {BUSINESS_CONFIG.state} •
              WhatsApp {BUSINESS_CONFIG.whatsappDisplay}
            </p>
            <p>
              Instagram:{" "}
              <a
                href="https://www.instagram.com/enfermeira.gisele.fzc/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#9e6452] dark:text-[#df9f8b] hover:underline"
              >
                @enfermeira.gisele.fzc
              </a>
            </p>
          </div>
          <p className="max-w-md">
            Conteúdo educativo. A indicação e o plano de cuidado dependem de
            avaliação profissional individualizada.
          </p>
        </div>
      </footer>

      {/* Botão flutuante de WhatsApp no celular */}
      <FloatingWhatsAppButton />
    </div>
  );
}