export interface Proyecto {
  titulo: string;
  descripcion: string;
  tecnologias: string[];
}

export const proyectos: Proyecto[] = [
  {
    titulo: "Portafolio web",
    descripcion: "Sitio hecho con Astro y Tailwind CSS.",
    tecnologias: ["Astro", "Tailwind CSS"]
  },
  {
    titulo: "Mi biblioteca",
    descripcion: "En preparación: app en Java.",
    tecnologias: ["Java"]
  }
];
