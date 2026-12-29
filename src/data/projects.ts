import type { ProjectItem } from "@site/types/site";

export const demoProjects: readonly ProjectItem[] = [
  {
    number: "01",
    title: "Estudio jurídico",
    category: "Profesionales",
    description:
      "Una exploración institucional sobria que muestra cómo organizar información profesional y contacto.",
    variant: "legal",
    formatLabel: "SITIO INSTITUCIONAL",
    backdropAsset: "/projects/legal-grid.svg",
    tags: ["Presencia institucional", "Imagen ejecutiva", "Contacto visible"],
    highlights: ["Presentación editorial", "Jerarquía sobria", "Contacto visible"],
  },
  {
    number: "02",
    title: "Restaurante",
    category: "Gastronomía",
    description:
      "Una exploración visual para presentar una carta, horarios y opciones de reserva.",
    variant: "restaurant",
    formatLabel: "EXPERIENCIA MULTIDISPOSITIVO",
    backdropAsset: "/projects/restaurant-aura.svg",
    tags: ["Carta visual", "Reservas", "Acceso móvil"],
    highlights: ["Vista en tablet y celular", "Reserva en un toque", "Estética cálida"],
  },
  {
    number: "03",
    title: "Comercio local",
    category: "Comercios",
    description:
      "Un catálogo visual elegante diseñado para exhibir una colección y explicar cada propuesta.",
    variant: "commerce",
    formatLabel: "TIENDA Y CATÁLOGO",
    backdropAsset: "/projects/commerce-mesh.svg",
    tags: ["Catálogo que vende", "Exhibición premium", "Compra ágil"],
    highlights: ["Enfoque en producto", "Navegación intuitiva", "Diseño atractivo"],
  },
  {
    number: "04",
    title: "Negocio local",
    category: "Negocios",
    description:
      "Una propuesta visual para presentar servicios, información comercial y contacto de un negocio local.",
    variant: "technology",
    formatLabel: "PRESENTACIÓN DEL NEGOCIO",
    backdropAsset: "/projects/tech-orbit.svg",
    tags: ["Información clara", "Imagen profesional", "Contacto directo"],
    highlights: ["Propuesta clara", "Impacto visual", "Enfoque estratégico"],
  },
] as const;
