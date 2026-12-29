import { ArrowUpRight, Building2, Scale, Store, Utensils, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { sectors } from "@site/data/studio";
import { ScrollReveal } from "@site/components/ui/scroll-reveal";
import { SectionHeading } from "@site/components/ui/section-heading";

const sectorIcons: Record<(typeof sectors)[number]["icon"], LucideIcon> = {
  scale: Scale,
  utensils: Utensils,
  store: Store,
  user: UserRound,
  building: Building2,
};

export function SectorsSection() {
  return (
    <section className="sectors-section section-pad" aria-labelledby="sectors-title">
      <div className="container sectors-layout">
        <div className="sectors-intro">
          <SectionHeading
            eyebrow="PARA QUIÉN"
            number="04"
            title="Cada negocio tiene su propia manera de contar."
            titleId="sectors-title"
            description="Partimos de lo que hacés para construir una presencia digital que tenga sentido para las personas que buscan tus servicios."
          />
          <span className="sectors-aside">
            DISTINTOS NEGOCIOS.
            <br />
            <b>UNA WEB PENSADA.</b>
          </span>
        </div>

        <ScrollReveal className="sectors-list" selector=".sector-row" stagger={0.06}>
          {sectors.map((sector) => {
            const Icon = sectorIcons[sector.icon];
            return (
              <a href="#contacto" className="sector-row" key={sector.number}>
                <span className="sector-row__number">{sector.number}</span>
                <span className="sector-row__icon">
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="sector-row__copy">
                  <strong>{sector.title}</strong>
                  <small>{sector.copy}</small>
                </span>
                <ArrowUpRight className="sector-row__arrow" size={16} aria-hidden="true" />
              </a>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
