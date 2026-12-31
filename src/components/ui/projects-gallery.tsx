"use client";

import { ArrowUpRight, Lock, Sparkles, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useState } from "react";
import { demoProjects } from "@site/data/projects";
import type { ProjectCategory, ProjectItem } from "@site/types/site";
import { ScrollReveal } from "@site/components/ui/scroll-reveal";

const CATEGORIES: readonly ("Todos" | ProjectCategory)[] = [
  "Todos",
  "Profesionales",
  "Gastronomía",
  "Comercios",
  "Negocios",
];

function LegalBrowserMockup({ asset }: { asset: string }) {
  return (
    <div
      className="mockup mockup--legal"
      style={{ backgroundImage: `url(${asset})` }}
      aria-hidden="true"
    >
      <div className="mock-browser">
        <div className="mock-browser__bar">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mock-browser__url">
            <Lock size={9} /> vertice-legal.demo
          </span>
          <span className="mock-browser__tag">ESTUDIO</span>
        </div>
        <div className="mock-browser__body">
          <div className="mock-legal__nav">
            <strong>VÉRTICE</strong>
            <span>Áreas · Equipo · Consulta</span>
          </div>
          <div className="mock-legal__hero">
            <div>
              <span className="mock-chip">SERVICIO PROFESIONAL</span>
              <h4>
                Asesoramiento
                <br />
                con perspectiva.
              </h4>
              <div className="mock-legal__cta">
                Agendar una consulta <ArrowUpRight size={10} />
              </div>
            </div>
            <div className="mock-legal__cards">
              <div>
                <small>01</small>
                <span>Negocios</span>
              </div>
              <div>
                <small>02</small>
                <span>Contratos</span>
              </div>
              <div>
                <small>03</small>
                <span>Litigios</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mock-float mock-float--legal">
        <span>CONFIANZA &amp; RESPALDO</span>
        <strong>Imagen ejecutiva</strong>
      </div>
    </div>
  );
}

function RestaurantDevicesMockup({ asset }: { asset: string }) {
  return (
    <div
      className="mockup mockup--restaurant"
      style={{ backgroundImage: `url(${asset})` }}
      aria-hidden="true"
    >
      <div className="mock-tablet">
        <div className="mock-tablet__head">
          <strong>CASA BRASA</strong>
          <span>MENÚ DE ESTACIÓN</span>
        </div>
        <div className="mock-tablet__grid">
          <div className="mock-dish">
            <span className="mock-dish__thumb mock-dish__thumb--a" />
            <small>Fuego lento</small>
            <b>Bife de chorizo</b>
          </div>
          <div className="mock-dish">
            <span className="mock-dish__thumb mock-dish__thumb--b" />
            <small>Entradas</small>
            <b>Provoleta ahumada</b>
          </div>
        </div>
        <div className="mock-tablet__foot">
          <span>
            <UtensilsCrossed size={9} /> Martes a domingo · 20:00
          </span>
          <span className="mock-tablet__pill">Reservar</span>
        </div>
      </div>

      <div className="mock-phone">
        <div className="mock-phone__notch" />
        <div className="mock-phone__body">
          <small>CARTA DIGITAL</small>
          <strong>El sabor de quedarse.</strong>
          <div className="mock-phone__item">
            <span>Principales</span>
            <span>→</span>
          </div>
          <div className="mock-phone__item">
            <span>Vinos</span>
            <span>→</span>
          </div>
          <div className="mock-phone__cta">Ver menú completo</div>
        </div>
      </div>
    </div>
  );
}

function CommerceInterfaceMockup({ asset }: { asset: string }) {
  return (
    <div
      className="mockup mockup--commerce"
      style={{ backgroundImage: `url(${asset})` }}
      aria-hidden="true"
    >
      <div className="mock-commerce__back">
        <div className="mock-commerce__header">
          <strong>FORMA</strong>
          <span>COLECCIÓN / 04</span>
        </div>
        <div className="mock-commerce__title">
          Pequeños
          <br />
          rituales diarios.
        </div>
        <div className="mock-commerce__swatches">
          <i style={{ background: "#815CFF" }} />
          <i style={{ background: "#36A8FF" }} />
          <i style={{ background: "#E5E7EB" }} />
        </div>
      </div>

      <div className="mock-product-card">
        <div className="mock-product-card__img" />
        <div className="mock-product-card__meta">
          <small>LÁMPARA ORBITAL</small>
          <strong>Edición vidrio</strong>
          <span>Nuevo ingreso</span>
        </div>
      </div>

      <div className="mock-cart-pill">
        <ShoppingBag size={12} />
        <span>Selección destacada · 02 piezas</span>
      </div>
    </div>
  );
}

function TechnologyDashboardMockup({ asset }: { asset: string }) {
  const bars = [38, 62, 49, 78, 66, 92, 84, 96];
  return (
    <div
      className="mockup mockup--technology"
      style={{ backgroundImage: `url(${asset})` }}
      aria-hidden="true"
    >
      <div className="mock-dash">
        <div className="mock-dash__side">
          <span className="mock-dash__logo">NEXO</span>
          <i className="is-on" />
          <i />
          <i />
          <i />
        </div>
        <div className="mock-dash__main">
          <div className="mock-dash__top">
            <div>
              <small>NEGOCIO LOCAL</small>
              <strong>Propuesta clara</strong>
            </div>
            <span className="mock-dash__status">
              <Sparkles size={9} /> Premium
            </span>
          </div>
          <div className="mock-dash__kpis">
            <div>
              <small>IMAGEN</small>
              <strong>Sólida</strong>
            </div>
            <div>
              <small>ALCANCE</small>
              <strong>Alto</strong>
            </div>
            <div>
              <small>IMPACTO</small>
              <strong>Total</strong>
            </div>
          </div>
          <div className="mock-dash__chart">
            {bars.map((height, i) => (
              <span
                key={i}
                style={{
                  height: `${height}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mock-float mock-float--tech">
        <span>POSICIONAMIENTO</span>
        <strong>Presencia que impone</strong>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.variant === "legal") return <LegalBrowserMockup asset={project.backdropAsset} />;
  if (project.variant === "restaurant")
    return <RestaurantDevicesMockup asset={project.backdropAsset} />;
  if (project.variant === "commerce")
    return <CommerceInterfaceMockup asset={project.backdropAsset} />;
  return <TechnologyDashboardMockup asset={project.backdropAsset} />;
}

export function ProjectsGallery() {
  const [activeCategory, setActiveCategory] = useState<"Todos" | ProjectCategory>("Todos");

  const filtered =
    activeCategory === "Todos"
      ? demoProjects
      : demoProjects.filter((project) => project.category === activeCategory);

  return (
    <div className="projects-gallery">
      <div className="projects-filters" role="tablist" aria-label="Filtrar proyectos por rubro">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill${isActive ? " is-active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <ScrollReveal
        key={activeCategory}
        className="projects-grid"
        selector=".project-card"
        stagger={0.09}
      >
        {filtered.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-preview">
              <div className="project-preview__chrome">
                <span>
                  {project.number} / {project.formatLabel}
                </span>
                <span>PROPUESTA VISUAL</span>
              </div>
              <ProjectVisual project={project} />
              <span className="project-preview__demo-label">MODELO DEMOSTRATIVO</span>
            </div>

            <div className="project-card__meta">
              <div>
                <span className="eyebrow">
                  <i aria-hidden="true" />
                  {project.number} / {project.category}
                </span>
                <h3>{project.title}</h3>
              </div>
              <a
                href="#contacto"
                className="project-card__arrow"
                aria-label={`Consultar por un proyecto similar a ${project.title}`}
              >
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <p>{project.description}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </ScrollReveal>
    </div>
  );
}
