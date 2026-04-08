export type LandingStat = {
  label: string;
  value: string;
};

export type LandingService = {
  title: string;
  description: string;
};

export type LandingExperience = {
  role: string;
  firm: string;
  period: string;
  location: string;
  highlights: string[];
};

export type LandingEducation = {
  degree: string;
  institution: string;
  period: string;
};

export type LandingPublication = {
  title: string;
  outlet: string;
  year: string;
};

export type LandingCase = {
  title: string;
  summary: string;
  outcome: string;
  year: string;
};

export type LandingConference = {
  title: string;
  event: string;
  location: string;
  year: string;
};

export type LandingTestimonial = {
  name: string;
  role: string;
  quote: string;
};

export type LandingSocial = {
  label: string;
  href: string;
};

export type LandingContent = {
  name: string;
  title: string;
  summary: string;
  location: string;
  availability: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  navigation: LandingSocial[];
  stats: LandingStat[];
  services: LandingService[];
  experience: LandingExperience[];
  education: LandingEducation[];
  publications: LandingPublication[];
  cases: LandingCase[];
  conferences: LandingConference[];
  testimonials: LandingTestimonial[];
  contact: {
    email: string;
    phone: string;
    office: string;
    responseTime: string;
    advisoryCost: string;
  };
  socials: LandingSocial[];
};

export const landingContent: LandingContent = {
  name: "Valentina Rojas",
  title: "Abogada | Derecho de Familia y Derecho Animal",
  summary:
    "Asesoría y representación en derecho de familia y derecho animal, con enfoque preventivo, humano y práctico.",
  location: "Santiago, Chile",
  availability: "Agenda abierta para nuevos casos",
  primaryCta: { label: "Agendar consulta", href: "#contacto" },
  secondaryCta: { label: "Ver especialidades", href: "#servicios" },
  navigation: [
    { label: "Servicios", href: "#servicios" },
    { label: "Casos", href: "#casos" },
    { label: "Experiencia", href: "#experiencia" },
    { label: "Formación", href: "#formacion" },
    { label: "Publicaciones", href: "#publicaciones" },
    { label: "Congresos", href: "#congresos" },
    { label: "Contacto", href: "#contacto" },
  ],
  stats: [
    { label: "Años de práctica", value: "8+" },
    { label: "Casos de familia y animal", value: "190+" },
    { label: "Publicaciones legales", value: "12" },
  ],
  services: [
    {
      title: "Derecho de familia",
      description:
        "Divorcios, cuidado personal, pensión de alimentos y medidas de protección.",
    },
    {
      title: "Derecho animal",
      description:
        "Defensa en maltrato, tenencia responsable y mediación de conflictos.",
    },
    {
      title: "Cambios de nombre",
      description:
        "Tramitación completa de cambio de nombre y rectificaciones.",
    },
    {
      title: "Testamentos y sucesiones",
      description:
        "Redacción de testamentos, posesión efectiva y planificación patrimonial.",
    },
  ],
  experience: [
    {
      role: "Abogada Asociada",
      firm: "Estudio Jurídico Álvarez & Partners",
      period: "2021 - Actualidad",
      location: "Santiago",
      highlights: [
        "Liderazgo de cartera en derecho de familia y causas de tenencia responsable.",
        "Representación en divorcios y acuerdos extrajudiciales complejos.",
        "Coordinación con peritos y equipos multidisciplinarios.",
      ],
    },
    {
      role: "Abogada Senior",
      firm: "Fundación Huellas Seguras",
      period: "2017 - 2021",
      location: "Santiago",
      highlights: [
        "Representación legal de casos de rescate y maltrato en tribunales locales.",
        "Negociación de convenios con municipios para programas de esterilización.",
        "Implementación de protocolos de adopción responsable en 12 comunas.",
      ],
    },
  ],
  education: [
    {
      degree: "Diplomado en Derecho Animal",
      institution: "Universidad de Buenos Aires",
      period: "2020",
    },
    {
      degree: "Licenciatura en Ciencias Jurídicas",
      institution: "Pontificia Universidad Católica de Chile",
      period: "2012 - 2016",
    },
  ],
  publications: [
    {
      title: "Protección animal y responsabilidad civil en Chile",
      outlet: "Libro",
      year: "2024",
    },
    {
      title: "Guía práctica de derecho de familia",
      outlet: "Libro",
      year: "2023",
    },
    {
      title: "Reseña: Avances en bienestar animal",
      outlet: "Revista Jurídica de Derecho Animal",
      year: "2023",
    },
    {
      title: "Investigación: Tenencia responsable en contextos urbanos",
      outlet: "Centro de Estudios Jurídicos",
      year: "2022",
    },
  ],
  cases: [
    {
      title: "Divorcio con acuerdos integrales",
      summary:
        "Representación en proceso contencioso con negociación paralela.",
      outcome: "Acuerdo de cuidado personal y pensión de alimentos.",
      year: "2024",
    },
    {
      title: "Cambio de nombre y rectificación",
      summary:
        "Tramitación completa con gestión de publicaciones y audiencias.",
      outcome: "Resolución favorable en plazo estándar.",
      year: "2023",
    },
    {
      title: "Causa de maltrato animal",
      summary:
        "Medidas cautelares y coordinación con equipos veterinarios.",
      outcome: "Rescate y reubicación de animales afectados.",
      year: "2022",
    },
  ],
  conferences: [
    {
      title: "Bienestar animal y responsabilidad civil",
      event: "Congreso Iberoamericano de Derecho Animal",
      location: "Buenos Aires, Argentina",
      year: "2024",
    },
    {
      title: "Familia, mediacion y acuerdos sostenibles",
      event: "Seminario Internacional de Derecho de Familia",
      location: "Lima, Peru",
      year: "2023",
    },
    {
      title: "Politicas publicas de tenencia responsable",
      event: "Encuentro Nacional de Derecho y Sociedad",
      location: "Santiago, Chile",
      year: "2022",
    },
  ],
  testimonials: [
    {
      name: "María Jara",
      role: "Directora, Fundación Rescate Vivo",
      quote:
        "Su claridad jurídica nos permitió proteger a más animales sin descuidar la viabilidad del proyecto.",
    },
    {
      name: "Rodrigo Pérez",
      role: "Gerente General, Clínica VetNova",
      quote:
        "Transformó un conflicto crítico en una solución que protegió a nuestros pacientes y reputación.",
    },
  ],
  contact: {
    email: "contacto@valentinarojas.com",
    phone: "+56 9 1234 5678",
    office: "Av. Apoquindo 4501, Las Condes",
    responseTime: "Respuesta promedio en 24 horas",
    advisoryCost: "Asesoria inicial desde $45.000 CLP",
  },
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Email", href: "mailto:contacto@valentinarojas.com" },
    { label: "WhatsApp", href: "https://wa.me/56912345678" },
  ],
};
