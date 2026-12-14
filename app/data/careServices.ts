export interface CareServiceItem {
  id: string;
  slug: string;
  title: string;
  shortSubtitle: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  whatsappPresetMessage: string;
}

export const CARE_SERVICES: CareServiceItem[] = [
  {
    id: "pos-cesarea",
    slug: "recuperacao-pos-cesarea",
    title: "Recuperação Pós-Cesárea",
    shortSubtitle: "Mais conforto, cicatrização e tranquilidade no pós-parto",
    summary:
      "Apoio especializado em laserterapia para estimular a regeneração natural dos tecidos, aliviar inchaço e desconfortos e ajudar você a viver o pós-parto com mais disposição no conforto do seu lar.",
    highlights: [
      "Auxilia na cicatrização e regeneração tecidual",
      "Reduz inchaço e desconfortos do pós-operatório",
      "Atendimento domiciliar sem precisar sair com o bebê",
      "Avaliação individualizada e segura",
    ],
    ctaLabel: "Conversar sobre pós-cesárea",
    whatsappPresetMessage:
      "Olá Gisele! Vi seu site de laserterapia em São Francisco do Sul e gostaria de conversar sobre recuperação pós-cesárea.",
  },
  {
    id: "cicatrizacao-feridas",
    slug: "cicatrizacao-de-feridas",
    title: "Cicatrização de Feridas",
    shortSubtitle: "Estímulo à regeneração celular e cuidado adjuvante",
    summary:
      "Terapia complementar baseada em evidências para auxiliar na cicatrização de feridas — como úlceras venosas e lesões de difícil cicatrização — reduzindo inflamação e dor com acompanhamento de enfermeira especialista.",
    highlights: [
      "Estimula a regeneração celular",
      "Reduz inflamação e dor local",
      "Auxilia na prevenção de complicações",
      "Acompanhamento com avaliação individualizada",
    ],
    ctaLabel: "Conversar sobre cicatrização de feridas",
    whatsappPresetMessage:
      "Olá Gisele! Vi seu site em São Francisco do Sul e gostaria de saber mais sobre laserterapia para cicatrização de feridas.",
  },
  {
    id: "suporte-mounjaro",
    slug: "suporte-uso-mounjaro",
    title: "Suporte Durante o Uso de Mounjaro",
    shortSubtitle: "Bem-estar, redução de inflamação e mais disposição",
    summary:
      "Cuidado complementar voltado a quem utiliza tirzepatida (Mounjaro) e busca aliviar dores musculares ou articulares, apoiar o metabolismo celular e promover mais bem-estar no dia a dia, sempre integrado ao acompanhamento médico.",
    highlights: [
      "Auxilia na redução de inflamação e dores",
      "Apoia o metabolismo celular e a circulação",
      "Promove bem-estar e disposição no processo",
      "Plano personalizado após avaliação",
    ],
    ctaLabel: "Conversar sobre suporte no emagrecimento",
    whatsappPresetMessage:
      "Olá Gisele! Vi seu site e gostaria de informações sobre laserterapia como suporte durante o uso de Mounjaro em SFS.",
  },
  {
    id: "avaliacao-geral",
    slug: "avaliacao-individualizada",
    title: "Avaliação Individualizada",
    shortSubtitle: "Cada caso é único — tire suas dúvidas com a especialista",
    summary:
      "Não sabe se a laserterapia se aplica ao seu caso ou tem dúvidas sobre o atendimento domiciliar em São Francisco do Sul? Fale diretamente para avaliarmos com calma.",
    highlights: [
      "Escuta atenta e orientação transparente",
      "Atendimento Home Care em São Francisco do Sul",
      "Conduta definida após avaliação clínica",
    ],
    ctaLabel: "Tirar dúvida com a Gisele",
    whatsappPresetMessage:
      "Olá Gisele! Gostaria de tirar uma dúvida sobre atendimento de laserterapia em São Francisco do Sul.",
  },
];

export const PILLARS = [
  {
    title: "Segurança",
    description: "Protocolos baseados em evidências e avaliação individualizada.",
  },
  {
    title: "Acolhimento",
    description: "Cuidado humano e respeitoso no conforto do seu lar.",
  },
  {
    title: "Ciência",
    description: "Fotobiomodulação aplicada por enfermeira especialista.",
  },
  {
    title: "Resultados",
    description: "Mais conforto, alívio de dor e apoio à regeneração.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "A aplicação da laserterapia dói?",
    answer:
      "Não. A laserterapia de baixa potência é indolor, não invasiva e confortável, realizada com critérios técnicos adequados a cada paciente.",
  },
  {
    question: "Como funciona o atendimento domiciliar em São Francisco do Sul?",
    answer:
      "O atendimento é realizado na modalidade Home Care em São Francisco do Sul, com horário combinado previamente para maior comodidade e segurança.",
  },
  {
    question: "Quantas sessões são necessárias?",
    answer:
      "Cada organismo responde de um jeito. A quantidade e a frequência das sessões são definidas após a avaliação inicial e acompanhadas conforme a evolução.",
  },
  {
    question: "Substitui o acompanhamento médico?",
    answer:
      "Não. A laserterapia atua como terapia complementar/adjuvante baseada em evidências, somando-se ao cuidado médico e à avaliação profissional.",
  },
];