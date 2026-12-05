export type Experience = {
  role: string;
  organization: string;
  period: string;
  location: string;
  setting: string;
  highlights: string[];
};

export const profile = {
  name: "Vânia Raskopf",
  title: "Enfermeira",
  location: "Canela, Rio Grande do Sul",
  email: "vaniaraskopf.vr@gmail.com",
  phone: "+55 51 99887-7333",
  phoneHref: "https://wa.me/5551998877333",
  linkedin: "https://www.linkedin.com/in/v%C3%A2nia-raskopf-9698b81b7/",
  availability: "Disponibilidade imediata · turnos da manhã ou noite",
};

export const experiences: Experience[] = [
  {
    role: "Técnica de Enfermagem",
    organization: "Hospital Moinhos de Vento",
    period: "out/2018 – atual",
    location: "Porto Alegre, RS",
    setting: "Ambulatório · sala de vacinas, cardiologia e Unidade de Diagnóstico por Imagem",
    highlights: [
      "Aplicação de vacinas conforme os protocolos institucionais.",
      "Atendimento a pacientes da cardiologia e preparo para exames de imagem.",
      "Organização das rotinas do setor e controle de materiais.",
    ],
  },
  {
    role: "Técnica de Enfermagem",
    organization: "Clínica de Reprodução Humana Dr. Nilo Frantz",
    period: "mar/2018 – out/2018",
    location: "Porto Alegre, RS",
    setting: "Bloco cirúrgico e laboratório",
    highlights: [
      "Auxílio em procedimentos no bloco cirúrgico.",
      "Esterilização e preparo de materiais cirúrgicos.",
      "Realização de exames laboratoriais e administração de medicamentos.",
    ],
  },
  {
    role: "Técnica de Enfermagem",
    organization: "Hospital Divina Providência",
    period: "ago/2014 – mai/2017",
    location: "Porto Alegre, RS",
    setting: "Centro Obstétrico e UTI Neonatal",
    highlights: [
      "Instrumentação cirúrgica em cesarianas e auxílio em partos.",
      "Cuidados à puérpera em recuperação e ao recém-nascido, incluindo prematuros e recém-nascidos de risco.",
      "Monitorização contínua, assistência respiratória e administração de medicamentos conforme prescrição.",
    ],
  },
  {
    role: "Técnica de Enfermagem",
    organization: "Hospital Vila Nova",
    period: "nov/2013 – ago/2014",
    location: "Porto Alegre, RS",
    setting: "UTI Adulto",
    highlights: [
      "Assistência a pacientes críticos, com monitorização contínua e administração de medicamentos.",
      "Apoio a procedimentos invasivos e ao suporte ventilatório.",
      "Atuação integrada com a equipe multiprofissional.",
    ],
  },
];

export const education = [
  { title: "Bacharelado em Enfermagem", institution: "Universidade La Salle · Canoas, RS", status: "Concluído em 2025", kind: "Graduação" },
  { title: "MBA em Gestão Hospitalar e Serviços de Saúde", institution: "Faculdade Líbano", status: "Concluído", kind: "MBA" },
  { title: "Pós-graduação em Estética Avançada", institution: "Inaesp", status: "Em andamento", kind: "Pós-graduação" },
];

export const internship: Experience = {
  role: "Estagiária de Enfermagem",
  organization: "Irmandade Santa Casa de Misericórdia de Porto Alegre",
  period: "2024 – 2025",
  location: "Porto Alegre, RS",
  setting: "Unidades de Internação dos hospitais São José e Pereira Filho",
  highlights: [
    "Assistência a pacientes internados sob supervisão de enfermeiro(a) e docente.",
    "Aplicação da SAE: histórico, diagnóstico, prescrição e evolução de enfermagem.",
    "Administração de medicamentos, curativos, controle de sinais vitais e acompanhamento clínico.",
    "Participação na passagem de plantão, organização da unidade e supervisão da equipe técnica.",
  ],
};

export const skills = [
  { title: "Assistência", items: ["Enfermagem hospitalar e ambulatorial", "Sistematização da Assistência de Enfermagem (SAE)", "Segurança do paciente", "Administração de medicamentos", "Obstetrícia e cuidado ao recém-nascido", "Paciente crítico", "Sala de vacinas e imunização"] },
  { title: "Gestão e rotina", items: ["Supervisão da equipe técnica", "Gestão de serviços de saúde", "Organização assistencial", "Educação em saúde", "Bloco cirúrgico e instrumentação", "Biossegurança e esterilização"] },
  { title: "Formação complementar", items: ["Instrumentação Cirúrgica", "Laserterapia", "Furo Humanizado"] },
];
