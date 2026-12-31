import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Code2,
  FolderKanban,
  LayoutTemplate,
  PanelsTopLeft,
  RefreshCw,
  Utensils,
} from "lucide-react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { services, type ServiceIcon } from "@site/data/services";
import { BentoTiltCard } from "@site/components/ui/bento-tilt-card";
import { ScrollReveal } from "@site/components/ui/scroll-reveal";
import { SectionHeading } from "@site/components/ui/section-heading";

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  layout: LayoutTemplate,
  code: Code2,
  panel: PanelsTopLeft,
  briefcase: BriefcaseBusiness,
  utensils: Utensils,
  building: Building2,
  refresh: RefreshCw,
  folder: FolderKanban,
};

function FeaturedPreview({ icon }: { icon: ServiceIcon }) {
  if (icon === "layout") {
    return (
      <div className="bento-preview bento-preview--ui" aria-hidden="true">
        <div className="bento-preview__swatch bento-preview__swatch--violet" />
        <div className="bento-preview__swatch bento-preview__swatch--blue" />
        <div className="bento-preview__wire">
          <span className="is-head" />
          <span className="is-row" />
          <span className="is-grid">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    );
  }
  if (icon === "code") {
    return (
      <div className="bento-preview bento-preview--marketing" aria-hidden="true">
        <div className="bento-mkt__pill">
          <small>01</small>
          <strong>Velocidad</strong>
        </div>
        <div className="bento-mkt__pill">
          <small>02</small>
          <strong>Confianza</strong>
        </div>
        <div className="bento-mkt__pill">
          <small>03</small>
          <strong>Conversión</strong>
        </div>
      </div>
    );
  }
  if (icon === "folder") {
    return (
      <div className="bento-preview bento-preview--portfolio" aria-hidden="true">
        <div className="bento-pf__profile">
          <span className="bento-pf__avatar" />
          <div>
            <strong>Tu perfil profesional</strong>
            <small>Proyectos · Trayectoria · Contacto</small>
          </div>
          <span className="bento-pf__pill">CV / DOSSIER</span>
        </div>
        <div className="bento-pf__grid">
          <div className="bento-pf__card bento-pf__card--a">
            <small>01</small>
            <span>Trabajos destacados</span>
          </div>
          <div className="bento-pf__card bento-pf__card--b">
            <small>02</small>
            <span>Presentación de marca</span>
          </div>
          <div className="bento-pf__card bento-pf__card--c">
            <small>03</small>
            <span>Consultas directas</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
}

function KioskPreview() {
  return (
    <div className="bento-preview bento-preview--kiosk">
      <Image
        src="/projects/kiosk-dashboard.jpg"
        alt="Laptop mostrando un panel de análisis y gráficos de negocio"
        width={1280}
        height={853}
      />
      <span className="kiosk-dashboard__photo-credit">IMAGEN ILUSTRATIVA · PIXABAY</span>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section className="services-section section-pad" id="servicios" aria-labelledby="services-title">
      <div className="container">
        <div className="section-topline">
          <SectionHeading
            eyebrow="LO QUE HACEMOS"
            number="02"
            title="Soluciones digitales pensadas para tu actividad."
            titleId="services-title"
            description="Diseñamos una presencia clara para que las personas puedan conocer tu trabajo, comprender tus servicios y ponerse en contacto con vos."
          />
          <span className="section-side-note">
            NUESTRAS
            <br />
            SOLUCIONES · 08
          </span>
        </div>

        <ScrollReveal className="bento-grid" selector=".bento-grid__item" stagger={0.07}>
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            const sizeClass =
              service.bentoSize === "full"
                ? "bento-grid__item--full"
                : service.bentoSize === "featured"
                  ? "bento-grid__item--featured"
                  : service.bentoSize === "wide"
                    ? "bento-grid__item--wide"
                    : "bento-grid__item--standard";

            return (
              <BentoTiltCard
                key={service.number}
                href="#contacto"
                serviceOption={service.contactOption}
                className={`bento-grid__item ${sizeClass}`}
              >
                <div className="bento-card__top">
                  <div className="bento-card__icon">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="bento-card__meta">
                    {service.badge ? (
                      <span className="bento-card__badge">{service.badge}</span>
                    ) : null}
                    <span className="bento-card__num">{service.number}</span>
                  </div>
                </div>

                {service.number === "05" ? (
                  <KioskPreview />
                ) : service.bentoSize === "featured" || service.bentoSize === "full" ? (
                  <FeaturedPreview icon={service.icon} />
                ) : null}

                <div className="bento-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="bento-card__bottom">
                  <span>{service.benefit}</span>
                  <span className="service-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </BentoTiltCard>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
