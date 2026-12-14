"use client";

import React, { useState } from "react";
import { CARE_SERVICES } from "../data/careServices";
import { WhatsAppDirectButton } from "./WhatsAppDirectButton";
export function CareServicesSection() {
  const [selectedId, setSelectedId] = useState<string>(CARE_SERVICES[0].id);

  return (
    <section
      id="cuidados"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#e6dcd2] dark:border-[#2c2520]"
    >
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-[#556b2f] dark:text-[#9cb374] mb-2">
          Áreas de Atuação
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#2d241e] dark:text-[#f5ede4] mb-3">
          Como a laserterapia pode ajudar na sua recuperação
        </h2>
        <p className="text-[#4a3f37] dark:text-[#cfc2b8] text-base leading-relaxed">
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
              className={`rounded-2xl border p-6 transition cursor-pointer flex flex-col justify-between bg-[#fffdf9] dark:bg-[#1d1815] ${
                isActive
                  ? "border-[#b57c6a] dark:border-[#d99e8b] shadow-md ring-1 ring-[#b57c6a]/30 dark:ring-[#d99e8b]/25"
                  : "border-[#e6dcd2] dark:border-[#332b26] hover:border-[#c89886] dark:hover:border-[#9e6a59]"
                }`}
            >
              <div>
                <h3 className="text-xl font-serif font-semibold text-[#2d241e] dark:text-[#f5ede4] mb-1">
                  {service.title}
                </h3>
                <p className="text-sm font-medium text-[#9e6452] dark:text-[#df9f8b] mb-3">
                  {service.shortSubtitle}
                </p>
                <p className="text-sm text-[#4a3f37] dark:text-[#cfc2b8] leading-relaxed mb-4">
                  {service.summary}
                </p>
                <ul className="space-y-1.5 mb-6 text-sm text-[#3b322c] dark:text-[#dfd4cb]">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#556b2f] dark:text-[#9cb374] font-bold">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <WhatsAppDirectButton
                label={service.ctaLabel}
                message={service.whatsappPresetMessage}
                trackingLocation={`service_${service.id}`}
                className="w-full bg-[#2f4528] text-[#fbf7f2] hover:bg-[#23351e] dark:bg-[#49683f] dark:text-[#f6faf4] dark:hover:bg-[#3c5733] focus:ring-[#2f4528]"
              />
            </article>
          );
        })}
      </div>
    </section>
  );
}