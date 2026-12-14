export type CareModality = "home-care" | "clinic";

export interface BusinessConfig {
  brandName: string;
  professionalName: string;
  coren: string;
  roleTitle: string;
  tagline: string;
  city: string;
  state: string;
  whatsappNumberE164: string; // Somente dígitos com DDI + DDD
  whatsappDisplay: string;
  primaryDomainPlanned: string;
  instagramHandle: string;
  instagramUrl: string;
  currentModality: CareModality;
  clinicMode: boolean; // Deixar false até montar a clínica física
  clinicFutureNote: string;
  neighborhoodsSfs: string[];
  schedule: {
    startHour: string;
    endHour: string;
    intervalMinutes: number;
    days: {
      monday: boolean;
      tuesday: boolean;
      wednesday: boolean;
      thursday: boolean;
      friday: boolean;
      saturday: boolean; // Desativado por enquanto; pronto para ativar no futuro
      sunday: boolean;
    };
    saturdayDisabledLabel: string;
    preferenceDisclaimer: string;
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: "Gisele F.Z.C.",
  professionalName: "Gisele Fabiane Zimmermann Custodio",
  coren: "COREN-SC 709866-ENF",
  roleTitle: "Enfermeira Especialista em Laserterapia",
  tagline: "Cuidar de você é o meu propósito.",
  city: "São Francisco do Sul",
  state: "SC",
  whatsappNumberE164: "5547984817720",
  whatsappDisplay: "(47) 98481-7720",
  primaryDomainPlanned: "https://giselelaser.com.br",
  instagramHandle: "@enfermeira.gisele.fzc",
  instagramUrl: "https://www.instagram.com/enfermeira.gisele.fzc/",
  currentModality: "home-care",
  clinicMode: false,
  clinicFutureNote:
    "Hoje o atendimento é 100% domiciliar (Home Care) em São Francisco do Sul, com estrutura planejada para futuramente contar também com um espaço clínico.",
  neighborhoodsSfs: [
    "Água Branca",
    "Centro",
    "Enseada",
    "Iperoba",
    "Laranjeiras",
    "Morro Grande",
    "Paulas",
    "Ervino",
    "Praia Grande",
    "Reta",
    "Rocio Grande",
    "Rocio Pequeno",
    "Acaraí",
    "Ubatuba",
    "Outro bairro em SFS",
  ],
  schedule: {
    startHour: "08:00",
    endHour: "18:00",
    intervalMinutes: 60,
    days: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: false,
      sunday: false,
    },
    saturdayDisabledLabel: "Sábados: atendimento indisponível no momento.",
    preferenceDisclaimer:
      "O dia e o horário escolhidos representam uma preferência inicial e serão confirmados pela enfermeira conforme a rota em São Francisco do Sul.",
  },
};

export function generateTimeSlots(
  startHour = BUSINESS_CONFIG.schedule.startHour,
  endHour = BUSINESS_CONFIG.schedule.endHour,
  intervalMinutes = BUSINESS_CONFIG.schedule.intervalMinutes
): string[] {
  const [startH, startM] = startHour.split(":").map(Number);
  const [endH, endM] = endHour.split(":").map(Number);

  const startTotal = startH * 60 + startM;
  const endTotal = endH * 60 + endM;
  const slots: string[] = [];

  for (let current = startTotal; current < endTotal; current += intervalMinutes) {
    const h = String(Math.floor(current / 60)).padStart(2, "0");
    const m = String(current % 60).padStart(2, "0");
    slots.push(`${h}:${m}`);
  }

  return slots;
}