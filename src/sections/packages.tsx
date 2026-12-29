"use client";

import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { servicePackages } from "@site/data/packages";
import { BentoTiltCard } from "@site/components/ui/bento-tilt-card";
import { ScrollReveal } from "@site/components/ui/scroll-reveal";
import { SectionHeading } from "@site/components/ui/section-heading";
import { requestServiceSelection } from "@site/lib/whatsapp";

export function PackagesSection() {
  return (
    <section className="packages-section section-pad" id="paquetes" aria-labelledby="packages-title">
      <div className="container">
        <div className="section-topline">
          <SectionHeading
            eyebrow="PAQUETES DE SERVICIOS"
            number="08"
            title="Elegí el punto de partida ideal."
            titleId="packages-title"
            description="Tres formatos claros y adaptables al alcance real de tu negocio. Sin letras chicas ni estructuras rígidas."
          />
          <span className="section-side-note">
            ALCANCE
            <br />
            ESCALABLE
          </span>
        </div>

        <ScrollReveal className="packages-grid" selector=".package-card-wrap" stagger={0.09}>
          {servicePackages.map((pkg) => (
            <BentoTiltCard
              key={pkg.id}
              className={`package-card-wrap${pkg.featured ? " is-featured" : ""}`}
              maxTilt={3.5}
            >
              <div className="package-card">
                <div className="package-card__head">
                  <span className="package-card__num">{pkg.number}</span>
                  {pkg.badge ? (
                    <span className="package-card__badge">
                      <Sparkles size={11} aria-hidden="true" />
                      {pkg.badge}
                    </span>
                  ) : null}
                </div>

                <h3>{pkg.name}</h3>
                <p className="package-card__tagline">{pkg.tagline}</p>

                <div className="package-card__price">
                  <strong>{pkg.priceLabel}</strong>
                  <small>{pkg.idealFor}</small>
                </div>

                <ul className="package-card__features">
                  {pkg.features.map((feature) => (
                    <li key={feature}>
                      <span className="package-card__check" aria-hidden="true">
                        <Check size={12} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className={`action-link ${pkg.featured ? "action-link--primary" : "action-link--secondary"} package-card__cta`}
                  onClick={() => requestServiceSelection(pkg.contactOption)}
                >
                  <span>{pkg.ctaLabel}</span>
                  <span className="action-link__icon" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              </div>
            </BentoTiltCard>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
