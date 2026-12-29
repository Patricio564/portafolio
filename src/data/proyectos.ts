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
    titulo: "Sobre mí",
    descripcion: "Soy Patricio Muñoz Herras, estudiante de programación apasionado por la tecnología, el desarrollo web y la inteligencia artificial. Me enfoco en crear proyectos modernos, funcionales e innovadores, combinando mis conocimientos de programación con herramientas de IA. Mi objetivo es seguir aprendiendo, enfrentar nuevos desafíos y crecer profesionalmente como desarrollador de software.",
    tecnologias: ["Java"],
    imagen: "/portafolio.png",
  },
];