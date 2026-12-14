"use client";

import React, { useMemo, useState } from "react";
import { BUSINESS_CONFIG, generateTimeSlots } from  "../config/business";
import { CARE_SERVICES } from  "../data/careServices";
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
      setValidationError("Escolha um dia de segunda a sexta para indicar sua preferência.");
      return;
    }

    if (!BUSINESS_CONFIG.schedule.days.saturday && isSaturdayIsoDate(preferredDate)) {
      setValidationError(BUSINESS_CONFIG.schedule.saturdayDisabledLabel);
      return;
    }

    if (!BUSINESS_CONFIG.schedule.days.sunday && isSundayIsoDate(preferredDate)) {
      setValidationError("Atendimento disponível de segunda a sexta, das 08:00 às 18:00.");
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

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="agendar"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-[#556b2f] mb-2">
          Agendamento e Contato
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif text-[#2d241e]">
          Escolha a forma mais fácil de falar comigo
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Caminho 1: Direto sem formulário (idosos, pressa, dúvida rápida) */}
        <div className="lg:col-span-5 rounded-2xl border border-[#e6dcd2] bg-[#fffdf9] p-6 sm:p-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#9e6452] mb-2">
            Caminho rápido • Sem formulário
          </span>
          <h3 className="text-2xl font-serif text-[#2d241e] mb-3">
            Prefere falar agora mesmo?
          </h3>
          <p className="text-sm sm:text-base text-[#4a3f37] leading-relaxed mb-6">
            Se você está com pressa, com desconforto ou prefere conversar direto
            pelo celular sem preencher campos, clique abaixo para abrir o WhatsApp.
          </p>

          <WhatsAppDirectButton
            label={`Chamar no WhatsApp • ${BUSINESS_CONFIG.whatsappDisplay}`}
            className="w-full bg-[#b57c6a] text-white hover:bg-[#9d6554] focus:ring-[#b57c6a]"
          />

          <p className="text-xs text-[#6b5d53] mt-4">
            Atendimento em {BUSINESS_CONFIG.city} ({BUSINESS_CONFIG.state}) • Seg a Sex,{" "}
            {BUSINESS_CONFIG.schedule.startHour} às {BUSINESS_CONFIG.schedule.endHour}.
          </p>
        </div>

        {/* Caminho 2: Preferência de horário + mensagem pronta */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-[#e6dcd2] bg-[#fffdf9] p-6 sm:p-8 space-y-5"
        >
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#556b2f] mb-1">
              Preferência de horário • Mensagem organizada
            </span>
            <h3 className="text-2xl font-serif text-[#2d241e]">
              Deixe sua preferência de dia e horário
            </h3>
            <p className="text-sm text-[#4a3f37] mt-1">
              Grade atual: segunda a sexta, das {BUSINESS_CONFIG.schedule.startHour} às{" "}
              {BUSINESS_CONFIG.schedule.endHour}.{" "}
              {!BUSINESS_CONFIG.schedule.days.saturday && (
                <span className="font-medium text-[#7a4e40]">
                  {BUSINESS_CONFIG.schedule.saturdayDisabledLabel}
                </span>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2d241e] mb-1.5">
                Seu nome (opcional)
              </label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Ex.: Maria / Familiar"
                className="w-full rounded-xl border border-[#d8cabd] bg-white px-3.5 py-2.5 text-sm text-[#2d241e]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2d241e] mb-1.5">
                Motivo do cuidado
              </label>
              <select
                value={careTopic}
                onChange={(e) => setCareTopic(e.target.value)}
                className="w-full rounded-xl border border-[#d8cabd] bg-white px-3.5 py-2.5 text-sm text-[#2d241e]"
              >
                {CARE_SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2d241e] mb-1.5">
                Bairro em São Francisco do Sul
              </label>
              <select
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full rounded-xl border border-[#d8cabd] bg-white px-3.5 py-2.5 text-sm text-[#2d241e]"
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
                <label className="block text-xs font-semibold text-[#2d241e] mb-1.5">
                  Dia preferido
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    setValidationError(null);
                  }}
                  className="w-full rounded-xl border border-[#d8cabd] bg-white px-3 py-2.5 text-sm text-[#2d241e]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2d241e] mb-1.5">
                  Horário (08h–18h)
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-[#d8cabd] bg-white px-3 py-2.5 text-sm text-[#2d241e]"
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
            <p className="text-sm font-medium text-[#9b2c2c] bg-[#fff5f5] border border-[#feb2b2] rounded-xl px-4 py-2.5">
              {validationError}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#2f4528] text-[#fbf7f2] px-6 py-3.5 text-sm font-semibold hover:bg-[#23351e] transition cursor-pointer"
          >
            Enviar Preferência no WhatsApp
          </button>

          <p className="text-xs text-[#6b5d53] leading-relaxed">
            {BUSINESS_CONFIG.schedule.preferenceDisclaimer}
          </p>
        </form>
      </div>
    </section>
  );
}