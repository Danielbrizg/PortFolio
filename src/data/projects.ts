export type Project = {
  title: string;
  description: string;
  tech: string[];
  href?: string;
  repo?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Proyecto Ejemplo",
    description: "Descripción breve del proyecto destacando el valor que aporta.",
    tech: ["Astro", "React", "TypeScript", "TailwindCSS"],
    href: "#",
    repo: "https://github.com/tu-usuario/proyecto-ejemplo",
  },
];
