export type NavItem = {
  readonly label: string;
  readonly href: string;
};

export type ServiceIcon =
  | "layout"
  | "code"
  | "panel"
  | "briefcase"
  | "utensils"
  | "building"
  | "refresh"
  | "folder";

export type ServiceItem = {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly benefit: string;
  readonly icon: ServiceIcon;
  readonly bentoSize?: "featured" | "wide" | "standard" | "full";
  readonly badge?: string;
  readonly contactOption:
    | "Diseño web"
    | "Desarrollo web"
    | "Landing page"
    | "Web profesional"
    | "Portafolio profesional"
    | "Web para restaurante"
    | "Rediseño web"
    | "Todavía no lo sé";
};

export type ProjectVariant = "legal" | "restaurant" | "commerce" | "technology";

export type ProjectCategory = "Profesionales" | "Gastronomía" | "Comercios" | "Negocios";

export type ProjectItem = {
  readonly number: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly description: string;
  readonly variant: ProjectVariant;
  readonly formatLabel: string;
  readonly backdropAsset: string;
  readonly tags: readonly string[];
  readonly highlights: readonly string[];
};

export type SectorIcon = "scale" | "utensils" | "store" | "user" | "building";

export type SectorItem = {
  readonly number: string;
  readonly title: string;
  readonly copy: string;
  readonly icon: SectorIcon;
};

export type ProcessStep = {
  readonly number: string;
  readonly title: string;
  readonly copy: string;
  readonly deliverable: string;
  readonly focus: string;
};

export type ServicePackage = {
  readonly id: string;
  readonly number: string;
  readonly name: string;
  readonly tagline: string;
  readonly idealFor: string;
  readonly priceLabel: string;
  readonly featured?: boolean;
  readonly badge?: string;
  readonly features: readonly string[];
  readonly ctaLabel: string;
  readonly contactOption:
    | "Diseño web"
    | "Desarrollo web"
    | "Landing page"
    | "Web profesional"
    | "Portafolio profesional"
    | "Web para restaurante"
    | "Rediseño web"
    | "Todavía no lo sé";
};

export type FaqItem = {
  readonly question: string;
  readonly answer: string;
};

export type OrbitalKeyframe = {
  readonly progress: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly scale: number;
  readonly rotX: number;
  readonly rotY: number;
  readonly rotZ: number;
  readonly ringSpread: number;
  readonly wireframeOpacity: number;
  readonly glowIntensity: number;
  readonly coreOpacity: number;
};
