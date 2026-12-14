"use client";

import React, { useState } from "react";
import { BUSINESS_CONFIG } from "../config/business";

const INSTAGRAM_HIGHLIGHTS = [
  {
    tag: "Pós-Parto",
    title: "Recuperação após a cesárea no lar",
    description:
      "Conteúdos sobre conforto, regeneração dos tecidos e rotina acolhedora para mães em SFS.",
    href: "#cuidados",
    cta: "Ver detalhes no site",
  },
  {
    tag: "Bem-Estar",
    title: "Laserterapia no suporte ao uso de Mounjaro",
    description:
      "Dicas e informações sobre cuidado complementar, inflamação e qualidade de vida.",
    href: "#cuidados",
    cta: "Ver detalhes no site",
  },
  {
    tag: "Cuidado Técnico",
    title: "Cicatrização de feridas e evolução",
    description:
      "Orientações sobre terapia adjuvante baseada em evidências e avaliação individualizada.",
    href: "#cuidados",
    cta: "Ver detalhes no site",
  },
];

export function InstagramSpotlightSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.instagramHandle);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="instagram"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#e6dcd2] dark:border-[#2c2520]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#556b2f] dark:text-[#9cb374] mb-2">
            Instagram Oficial
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#2d241e] dark:text-[#f5ede4]">
            Acompanhe o dia a dia em{" "}
            <span className="text-[#9e6452] dark:text-[#df9f8b]">
              {BUSINESS_CONFIG.instagramHandle}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#4a3f37] dark:text-[#cfc2b8] mt-2 max-w-2xl">
            Veja orientações educativas, novidades e conteúdos sobre laserterapia
            em {BUSINESS_CONFIG.city} diretamente no perfil da Gisele.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={BUSINESS_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#b57c6a] text-white hover:bg-[#9d6554] dark:bg-[#c68875] dark:text-[#161210] dark:hover:bg-[#d39683] px-5 py-2.5 text-sm font-semibold transition"
          >
            Abrir Perfil no Instagram
          </a>
          <button
            type="button"
            onClick={handleCopyHandle}
            className="inline-flex items-center justify-center rounded-full border border-[#d8cabd] dark:border-[#473c35] bg-[#fffdf9] dark:bg-[#1d1815] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#2d241e] dark:text-[#f5ede4] hover:border-[#b57c6a] transition cursor-pointer"
          >
            {copied ? "Copiado!" : `Copiar ${BUSINESS_CONFIG.instagramHandle}`}
          </button>
        </div>
      </div>

      {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {INSTAGRAM_HIGHLIGHTS.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[#e6dcd2] dark:border-[#332b26] bg-[#fffdf9] dark:bg-[#1d1815] p-6 flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#556b2f] dark:text-[#9cb374] mb-2">
                {item.tag}
              </span>
              <h3 className="text-lg font-serif font-semibold text-[#2d241e] dark:text-[#f5ede4] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#4a3f37] dark:text-[#cfc2b8] leading-relaxed mb-5">
                {item.description}
              </p>
            </div>

            <a
              href={item.href}
              className="text-sm font-semibold text-[#9e6452] dark:text-[#df9f8b] hover:underline"
            >
              {item.cta} →
            </a>
          </div>
        ))}
      </div> */}
    </section>
  );
}