export interface Proyecto {
  titulo: string;
  descripcion: string;
  tecnologias: string[];
  imagen: string;
  repo: string;
}

export const proyectos: Proyecto[] = [
  {
    titulo: "Portafolio web",
    repo: "https://github.com/Patricio564/portafolio",
    descripcion: "Sitio hecho con Astro y Tailwind.",
    tecnologias: ["Astro", "Tailwind"],
    imagen: "/portafolio.png",
  },
  {
  titulo: "Lista de tareas",
  descripcion: "Permite agregar, completar y borrar tareas, y las guarda en el navegador.",
  tecnologias: ["HTML", "CSS", "JavaScript"],
  imagen: "/tareas.png",
  repo: "https://github.com/Patricio564/lista-tareas",
},
];