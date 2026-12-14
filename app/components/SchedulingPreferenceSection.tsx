"use client";

import React, { useMemo, useState } from "react";
import { BUSINESS_CONFIG, generateTimeSlots } from "../config/business";
import { trackEvent } from "../utils/analytics";
import { CARE_SERVICES } from "../data/careServices";
import {
  buildPreferenceWhatsAppUrl,
  isSaturdayIsoDate,
  isSundayIsoDate,
} from "../utils/whatsapp";
import { WhatsAppDirectButton } from "./WhatsAppDirectButton";
export function SchedulingPreferenceSection() {
  const timeSlots = useMemo(() => generateTimeSlots(), []);

  const [patientName, setPatientName] = useState("");
  const [careTopic, setCareTopic] = useState(CARE_SERVICES[0].title);
  const [neighborhood, setNeighborhood] = useState(
    BUSINESS_CONFIG.neighborhoodsSfs[0]
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(timeSlots[0] ?? "09:00");
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!preferredDate) {
      setValidationError(
        "Escolha um dia de segunda a sexta para indicar sua preferência."
      );
      return;
    }

    if (
      !BUSINESS_CONFIG.schedule.days.saturday &&
      isSaturdayIsoDate(preferredDate)
    ) {
      setValidationError(BUSINESS_CONFIG.schedule.saturdayDisabledLabel);
      return;
    }

    if (
      !BUSINESS_CONFIG.schedule.days.sunday &&
      isSundayIsoDate(preferredDate)
    ) {
      setValidationError(
        "Atendimento disponível de segunda a sexta, das 08:00 às 18:00."
      );
      return;
    }

    setValidationError(null);
    const url = buildPreferenceWhatsAppUrl({
      patientName,
      careTopic,
      neighborhood,
      preferredDate,
      preferredTime,
    });

    trackEvent("schedule_preference_submit", {
      care_topic: careTopic,
      neighborhood: neighborhood,
      preferred_time: preferredTime,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="agendar"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#e6dcd2] dark:border-[#2c2520]"
    >
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-[#556b2f] dark:text-[#9cb374] mb-2">
          Agendamento e Contato
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#2d241e] dark:text-[#f5ede4]">
          Escolha a forma mais fácil de falar comigo
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Caminho 1: Direto sem formulário */}
        <div className="lg:col-span-5 rounded-2xl border border-[#e6dcd2] dark:border-[#332b26] bg-[#fffdf9] dark:bg-[#1d1815] p-6 sm:p-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#9e6452] dark:text-[#df9f8b] mb-2">
            Caminho rápido • Sem formulário
          </span>
          <h3 className="text-2xl font-serif text-[#2d241e] dark:text-[#f5ede4] mb-3">
            Prefere falar agora mesmo?
          </h3>
          <p className="text-sm sm:text-base text-[#4a3f37] dark:text-[#cfc2b8] leading-relaxed mb-6">
            Se você está com pressa, com desconforto ou prefere conversar direto
            pelo celular sem preencher campos, clique abaixo para abrir o WhatsApp.
          </p>

          <WhatsAppDirectButton
            label={`Chamar no WhatsApp • ${BUSINESS_CONFIG.whatsappDisplay}`}
            trackingLocation="scheduling_direct_box"
            className="w-full bg-[#b57c6a] text-white hover:bg-[#9d6554] dark:bg-[#c68875] dark:text-[#161210] dark:hover:bg-[#d39683] focus:ring-[#b57c6a]"
          />

          <p className="text-xs text-[#6b5d53] dark:text-[#b2a499] mt-4">
            Atendimento em {BUSINESS_CONFIG.city} ({BUSINESS_CONFIG.state}) • Seg a
            Sex, {BUSINESS_CONFIG.schedule.startHour} às{" "}
            {BUSINESS_CONFIG.schedule.endHour}.
          </p>
        </div>

        {/* Caminho 2: Preferência de horário + mensagem pronta */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-[#e6dcd2] dark:border-[#332b26] bg-[#fffdf9] dark:bg-[#1d1815] p-6 sm:p-8 space-y-5"
        >
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#556b2f] dark:text-[#9cb374] mb-1">
              Preferência de horário • Mensagem organizada
            </span>
            <h3 className="text-2xl font-serif text-[#2d241e] dark:text-[#f5ede4]">
              Deixe sua preferência de dia e horário
            </h3>
            <p className="text-sm text-[#4a3f37] dark:text-[#cfc2b8] mt-1">
              Grade atual: segunda a sexta, das {BUSINESS_CONFIG.schedule.startHour}{" "}
              às {BUSINESS_CONFIG.schedule.endHour}.{" "}
              {!BUSINESS_CONFIG.schedule.days.saturday && (
                <span className="font-medium text-[#7a4e40] dark:text-[#e0a694]">
                  {BUSINESS_CONFIG.schedule.saturdayDisabledLabel}
                </span>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2d241e] dark:text-[#f5ede4] mb-1.5">
                Seu nome (opcional)
              </label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Ex.: Maria / Familiar"
                className="w-full rounded-xl border border-[#d8cabd] dark:border-[#473c35] bg-white dark:bg-[#14110f] px-3.5 py-2.5 text-sm text-[#2d241e] dark:text-[#f5ede4] placeholder:text-[#8c7d72] dark:placeholder:text-[#88796e]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2d241e] dark:text-[#f5ede4] mb-1.5">
                Motivo do cuidado
              </label>
              <select
                value={careTopic}
                onChange={(e) => setCareTopic(e.target.value)}
                className="w-full rounded-xl border border-[#d8cabd] dark:border-[#473c35] bg-white dark:bg-[#14110f] px-3.5 py-2.5 text-sm text-[#2d241e] dark:text-[#f5ede4]"
              >
                {CARE_SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2d241e] dark:text-[#f5ede4] mb-1.5">
                Bairro em São Francisco do Sul
              </label>
              <select
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full rounded-xl border border-[#d8cabd] dark:border-[#473c35] bg-white dark:bg-[#14110f] px-3.5 py-2.5 text-sm text-[#2d241e] dark:text-[#f5ede4]"
              >
                {BUSINESS_CONFIG.neighborhoodsSfs.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2d241e] dark:text-[#f5ede4] mb-1.5">
                  Dia preferido
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    setValidationError(null);
                  }}
                  className="w-full rounded-xl border border-[#d8cabd] dark:border-[#473c35] bg-white dark:bg-[#14110f] px-3 py-2.5 text-sm text-[#2d241e] dark:text-[#f5ede4]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2d241e] dark:text-[#f5ede4] mb-1.5">
                  Horário (08h–18h)
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-[#d8cabd] dark:border-[#473c35] bg-white dark:bg-[#14110f] px-3 py-2.5 text-sm text-[#2d241e] dark:text-[#f5ede4]"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {validationError && (
            <p className="text-sm font-medium text-[#9b2c2c] dark:text-[#feb2b2] bg-[#fff5f5] dark:bg-[#361919] border border-[#feb2b2] dark:border-[#742a2a] rounded-xl px-4 py-2.5">
              {validationError}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#2f4528] text-[#fbf7f2] hover:bg-[#23351e] dark:bg-[#49683f] dark:text-[#f6faf4] dark:hover:bg-[#3c5733] px-6 py-3.5 text-sm font-semibold transition cursor-pointer"
          >
            Enviar Preferência no WhatsApp
          </button>

          <p className="text-xs text-[#6b5d53] dark:text-[#b2a499] leading-relaxed">
            {BUSINESS_CONFIG.schedule.preferenceDisclaimer}
          </p>
        </form>
      </div>
    </section>
  );
}