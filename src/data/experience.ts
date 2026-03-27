export type ExperienceItem = {
  company: string;
  role: string;
  location?: string;
  period: string;
  description: string;
  highlights?: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Empresa Ejemplo",
    role: "Desarrollador Fullstack",
    location: "Ciudad, País",
    period: "2023 - Presente",
    description: "Construcción de aplicaciones web escalables con enfoque en la experiencia del usuario.",
    highlights: [
      "Implementación de un sistema de diseño reutilizable.",
      "Optimización de carga y rendimiento en producción.",
    ],
  },
];
