import { BUSINESS_CONFIG } from "../config/business";

export interface SchedulePreferencePayload {
  patientName?: string;
  careTopic: string;
  neighborhood: string;
  preferredDate: string; // YYYY-MM-DD
  preferredTime: string; // HH:mm
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumberE164}?text=${encoded}`;
}

export function buildDirectWhatsAppUrl(customMessage?: string): string {
  const defaultMsg = `Olá Gisele! Encontrei seu site e gostaria de saber sobre atendimento domiciliar de laserterapia em ${BUSINESS_CONFIG.city}.`;
  return buildWhatsAppUrl(customMessage ?? defaultMsg);
}

function formatDateBr(isoDate: string): string {
  if (!isoDate) return "A combinar";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

export function buildPreferenceWhatsAppUrl(
  payload: SchedulePreferencePayload
): string {
  const formattedDate = formatDateBr(payload.preferredDate);
  const nameLine = payload.patientName?.trim()
    ? `*Nome:* ${payload.patientName.trim()}\n`
    : "";

  const message = [
    `Olá Gisele! Gostaria de solicitar uma avaliação de laserterapia (${BUSINESS_CONFIG.currentModality === "home-care" ? "Home Care" : "Clínica"}):`,
    ``,
    `${nameLine.trim()}`,
    `*Assunto:* ${payload.careTopic}`,
    `*Bairro em SFS:* ${payload.neighborhood}`,
    `*Preferência de dia:* ${formattedDate}`,
    `*Preferência de horário:* ${payload.preferredTime}`,
    ``,
    `Sei que é uma preferência sujeita à confirmação da sua agenda/rota. Podemos confirmar?`,
  ]
    .filter((line) => line !== undefined)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");

  return buildWhatsAppUrl(message);
}

export function isSaturdayIsoDate(isoDate: string): boolean {
  if (!isoDate) return false;
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return false;
  const dateObj = new Date(Date.UTC(year, month - 1, day));
  return dateObj.getUTCDay() === 6;
}

export function isSundayIsoDate(isoDate: string): boolean {
  if (!isoDate) return false;
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return false;
  const dateObj = new Date(Date.UTC(year, month - 1, day));
  return dateObj.getUTCDay() === 0;
}