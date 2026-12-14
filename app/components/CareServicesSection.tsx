"use client";

import React, { useState } from "react";
import { CARE_SERVICES } from  "../data/careServices";
import { WhatsAppDirectButton } from "./WhatsAppDirectButton";

export function CareServicesSection() {
  const [selectedId, setSelectedId] = useState<string>(CARE_SERVICES[0].id);

  return (
    <section id="cuidados" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-[#556b2f] mb-2">
          Áreas de Atuação
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#2d241e] mb-3">
          Como a laserterapia pode ajudar na sua recuperação
        </h2>
        <p className="text-[#4a3f37] text-base leading-relaxed">
          Recurso complementar não invasivo, indolor e baseado em evidências,
          sempre com avaliação individualizada.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CARE_SERVICES.map((service) => {
          const isActive = selectedId === service.id;
          return (
            <article
              key={service.id}
              onClick={() => setSelectedId(service.id)}
              className={`rounded-2xl border p-6 transition cursor-pointer flex flex-col justify-between bg-[#fffdf9] ${
                isActive
                  ? "border-[#b57c6a] shadow-md ring-1 ring-[#b57c6a]/30"
                  : "border-[#e6dcd2] hover:border-[#c89886]"
              }`}
            >
              <div>
                <h3 className="text-xl font-serif font-semibold text-[#2d241e] mb-1">
                  {service.title}
                </h3>
                <p className="text-sm font-medium text-[#9e6452] mb-3">
                  {service.shortSubtitle}
                </p>
                <p className="text-sm text-[#4a3f37] leading-relaxed mb-4">
                  {service.summary}
                </p>
                <ul className="space-y-1.5 mb-6 text-sm text-[#3b322c]">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#556b2f] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <WhatsAppDirectButton
                label={service.ctaLabel}
                message={service.whatsappPresetMessage}
                className="w-full bg-[#2f4528] text-[#fbf7f2] hover:bg-[#23351e] focus:ring-[#2f4528]"
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}