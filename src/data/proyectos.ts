export interface Proyecto {
  titulo: string;
  descripcion: string;
  tecnologias: string[];
  imagen: string;
}

export const proyectos: Proyecto[] = [
  {
    titulo: "Portafolio web",
    descripcion: "Sitio hecho con Astro y Tailwind.",
    tecnologias: ["Astro", "Tailwind"],
    imagen: "/portafolio.png",
  },
  {
    titulo: "Mi biblioteca",
    descripcion: "En preparación: app en Java.",
    tecnologias: ["Java"],
    imagen: "/portafolio.png",
  },
];