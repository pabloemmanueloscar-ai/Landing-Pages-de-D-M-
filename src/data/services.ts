import type { ServiceItem } from "@site/types/site";

export const services: readonly ServiceItem[] = [
  {
    number: "01",
    title: "Diseño y desarrollo web",
    description:
      "Creamos páginas profesionales que presentan tu trabajo, tus servicios y tu información de contacto de forma clara.",
    benefit: "Una presencia propia accesible desde celulares.",
    icon: "layout",
    bentoSize: "featured",
    badge: "IDENTIDAD DE MARCA",
    contactOption: "Diseño web",
  },
  {
    number: "02",
    title: "Desarrollo web",
    description:
      "Tu sitio listo para celulares y computadoras, con carga veloz, navegación clara y una experiencia pensada para presentar tu negocio.",
    benefit: "Tecnología adaptable a tu proyecto.",
    icon: "code",
    bentoSize: "featured",
    badge: "ALTO RENDIMIENTO",
    contactOption: "Desarrollo web",
  },
  {
    number: "03",
    title: "Landing pages",
    description:
      "Páginas directas y persuasivas creadas para presentar una oferta, campaña o servicio y transformar visitas en consultas concretas.",
    benefit: "Un mensaje claro orientado a recibir consultas.",
    icon: "panel",
    bentoSize: "standard",
    contactOption: "Landing page",
  },
  {
    number: "04",
    title: "Web para profesionales",
    description:
      "Una presencia seria y ordenada para estudios, consultores y especialistas que quieren explicar bien sus servicios.",
    benefit: "Tus servicios presentados con autoridad.",
    icon: "briefcase",
    bentoSize: "standard",
    contactOption: "Web profesional",
  },
  {
    number: "05",
    title: "Sistema de gestión para kioscos",
    description:
      "Próximamente: un sistema a medida para administrar caja, registrar ingresos y egresos, gestionar stock, leer códigos QR y organizar la facturación.",
    benefit: "Caja, stock y movimientos en un solo sistema.",
    icon: "panel",
    bentoSize: "standard",
    badge: "PRÓXIMAMENTE",
    contactOption: "Todavía no lo sé",
  },
  {
    number: "06",
    title: "Web para pequeños negocios",
    description:
      "Sitios claros y funcionales para presentar servicios, horarios, contacto y productos de un comercio o emprendimiento.",
    benefit: "Una presencia ordenada para tu negocio.",
    icon: "building",
    bentoSize: "wide",
    badge: "POSICIONAMIENTO",
    contactOption: "Todavía no lo sé",
  },
  {
    number: "07",
    title: "Rediseño web",
    description:
      "Transformamos tu página actual en una presentación moderna y clara para quienes buscan tu propuesta.",
    benefit: "Renová tu impacto sin perder tu esencia.",
    icon: "refresh",
    bentoSize: "wide",
    badge: "TRANSFORMACIÓN",
    contactOption: "Rediseño web",
  },
  {
    number: "08",
    title: "Portafolio para profesionales",
    description:
      "Creamos portafolios personales de alto impacto para arquitectos, diseñadores, fotógrafos, médicos y especialistas que quieren lucir su trabajo, trayectoria y CV con distinción.",
    benefit: "Tu talento destacado para abrir nuevas oportunidades.",
    icon: "folder",
    bentoSize: "full",
    badge: "NUEVO · MARCA PERSONAL",
    contactOption: "Portafolio profesional",
  },
] as const;

export type { ServiceIcon } from "@site/types/site";
