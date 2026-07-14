/** Contenido editable de las secciones de la landing. */

export type Service = {
  title: string;
  description: string;
  icon: string; // id del ícono en components/Icon.astro
};

export const services: Service[] = [
  {
    title: "Anteproyectos",
    description:
      "Desarrollamos propuestas arquitectónicas basadas en la normativa vigente, optimizando el potencial del inmueble desde las primeras etapas.",
    icon: "draft",
  },
  {
    title: "Prefactibilidad",
    description:
      "Analizamos indicadores urbanísticos y restricciones para determinar la viabilidad del proyecto.",
    icon: "check",
  },
  {
    title: "Permiso de Obra",
    description:
      "Gestionamos la documentación y presentación necesaria para obtener la autorización correspondiente.",
    icon: "permit",
  },
  {
    title: "Permiso de Demolición",
    description:
      "Tramitamos permisos para demolición total o parcial de edificaciones conforme a la normativa vigente.",
    icon: "demolition",
  },
  {
    title: "Aviso de Obra",
    description:
      "Gestión y presentación de avisos para obras de menor complejidad.",
    icon: "notice",
  },
  {
    title: "Conforme a Obra",
    description:
      "Asistencia en la obtención de conformes y documentación final.",
    icon: "stamp",
  },
  {
    title: "Regularizaciones",
    description:
      "Regularización de obras ejecutadas y adecuación documental.",
    icon: "regularize",
  },
  {
    title: "Consultas Urbanísticas",
    description:
      "Interpretación normativa y asesoramiento previo para la toma de decisiones.",
    icon: "consult",
  },
  {
    title: "Consultas a DGIUR",
    description:
      "Análisis y gestión de consultas específicas relacionadas con criterios urbanísticos.",
    icon: "location",
  },
];

export type Step = {
  number: string;
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    number: "01",
    title: "Analizamos",
    description:
      "Estudiamos la normativa aplicable y las posibilidades del inmueble.",
  },
  {
    number: "02",
    title: "Proyectamos",
    description:
      "Desarrollamos la estrategia y el anteproyecto más conveniente.",
  },
  {
    number: "03",
    title: "Gestionamos",
    description:
      "Tramitamos cada instancia ante los organismos correspondientes.",
  },
  {
    number: "04",
    title: "Acompañamos",
    description:
      "Realizamos seguimiento hasta la obtención del resultado.",
  },
];

export const benefits: string[] = [
  "Experiencia en normativa urbana de CABA.",
  "Soluciones claras y personalizadas.",
  "Comunicación constante.",
  "Seguimiento integral de expedientes.",
  "Optimización de tiempos de gestión.",
];
