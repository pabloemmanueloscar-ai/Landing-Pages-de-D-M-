import type { NavItem, ProcessStep, SectorItem } from "@site/types/site";

export const navigation: readonly NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Paquetes", href: "#paquetes" },
] as const;

export const sectors: readonly SectorItem[] = [
  {
    number: "01",
    title: "Profesionales y estudios",
    copy: "Sitios claros para abogados, contadores, médicos, psicólogos y especialistas que necesitan mostrar sus servicios.",
    icon: "scale",
  },
  {
    number: "02",
    title: "Comercios y quioscos",
    copy: "Presencias digitales y catálogos adaptados a almacenes, quioscos, tiendas y negocios de barrio.",
    icon: "store",
  },
  {
    number: "03",
    title: "Talleres y producción",
    copy: "Sitios web para talleres de carpintería, empresas metalúrgicas, ferreterías y servicios técnicos.",
    icon: "building",
  },
  {
    number: "04",
    title: "Salud y bienestar",
    copy: "Sitios web para odontólogos y otros profesionales de la salud y la estética, así como para ópticas y gimnasios.",
    icon: "utensils",
  },
  {
    number: "05",
    title: "Currículums y portafolios",
    copy: "Presentaciones personales para mostrar trayectoria, proyectos, servicios y contacto profesional.",
    icon: "user",
  },
] as const;

export const processSteps: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Descubrimiento",
    copy: "Escuchamos tu necesidad, conocemos a quién querés llegar y definimos qué necesita comunicar tu marca.",
    deliverable: "Enfoque estratégico y objetivos claros",
    focus: "Estrategia",
  },
  {
    number: "02",
    title: "Planificación",
    copy: "Definimos el mensaje, el recorrido del visitante y las secciones clave para guiar cada visita hacia la consulta.",
    deliverable: "Hoja de ruta y estructura",
    focus: "Dirección",
  },
  {
    number: "03",
    title: "Diseño",
    copy: "Creamos una propuesta visual impactante, elegante y alineada con el prestigio de tu marca para causar una gran primera impresión.",
    deliverable: "Identidad visual y propuesta creativa",
    focus: "Imagen de marca",
  },
  {
    number: "04",
    title: "Desarrollo",
    copy: "Llevamos la propuesta a la realidad con máxima fluidez, lectura impecable en celulares y una experiencia de primer nivel.",
    deliverable: "Sitio web listo para presentar el negocio",
    focus: "Ejecución",
  },
  {
    number: "05",
    title: "Lanzamiento",
    copy: "Revisamos cada detalle antes de publicar y acordamos el acompañamiento necesario para dejar la presencia digital lista.",
    deliverable: "Publicación verificada y acompañamiento",
    focus: "Despegue",
  },
] as const;

export const differentiators = [
  "Una imagen seria y memorable que eleva tu marca desde el primer segundo",
  "Estrategia pensada para transformar visitas en consultas reales",
  "Diseño exclusivo adaptado a la identidad y objetivos de tu negocio",
  "Experiencia impecable en celulares, tablets y computadoras",
  "Mensajes claros y persuasivos que facilitan la decisión de compra",
  "Atención directa, cercana y sin vueltas en cada etapa",
  "Presencia digital cuidada y coherente con tu manera de trabajar",
] as const;
