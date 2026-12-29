import { ArrowDown, ArrowUpRight, MoveUpRight, Sparkles } from "lucide-react";
import { ActionLink } from "@site/components/ui/action-link";

export function HeroSection() {
  return (
    <section className="hero-section" id="inicio" aria-labelledby="hero-title">
      <div className="hero-section__grid container">
        <div className="hero-copy">
          <div className="hero-kicker hero-stagger">
            <span className="pulse-dot" />
            <span>ESTUDIO CREATIVO</span>
            <span className="hero-kicker__line" />
            <span>DISEÑO &amp; ESTRATEGIA WEB</span>
          </div>

          <p className="hero-overline hero-stagger">
            <Sparkles size={13} aria-hidden="true" />
            Tu marca merece destacar desde el primer segundo.
          </p>

          <h1 id="hero-title" className="hero-stagger">
            Tu negocio
            <br />
            <span>merece estar</span>
            <br />
            <em>en internet.</em>
          </h1>

          <p className="hero-description hero-stagger">
            Diseñamos y desarrollamos páginas web modernas y funcionales para
            profesionales, comercios y emprendedores. También podemos crear
            una conexión directa con tus clientes mediante tarjetas y folletos
            que llevan a tu sitio con un QR.
          </p>

          <div className="hero-actions hero-stagger">
            <ActionLink href="#contacto" variant="primary" icon={<ArrowUpRight size={16} />}>
              Solicitar presupuesto
            </ActionLink>
            <ActionLink href="#servicios" variant="secondary" icon={<MoveUpRight size={15} />}>
              Conocer soluciones
            </ActionLink>
          </div>

          <div className="hero-metrics hero-stagger" aria-label="Propuesta de valor">
            <div>
              <strong>Diseño</strong>
              <span>Identidad visual clara</span>
            </div>
            <div>
              <strong>Desarrollo</strong>
              <span>Experiencias funcionales</span>
            </div>
            <div>
              <strong>A medida</strong>
              <span>Adaptado a tu necesidad</span>
            </div>
          </div>

          <div className="hero-footnote hero-stagger">
            <span>01 / 09</span>
            <span>UNA PRESENCIA DIGITAL PENSADA PARA HACERTE CRECER</span>
            <a href="#estudio" aria-label="Continuar a nuestra propuesta">
              <ArrowDown size={15} />
            </a>
          </div>
        </div>

        {/* Transparent viewport framing the ambient visual */}
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art__index">
            MARCA <span>·</span> ALTO IMPACTO
          </div>
          <div className="hero-art__frame" />
          <div className="hero-art__annotation hero-art__annotation--top">
            <span>01</span> IDENTIDAD
            <br />
            QUE SE RECUERDA
          </div>
          <div className="hero-art__annotation hero-art__annotation--bottom">
            ESTRATEGIA
            <br />
            <strong>+ POSICIONAMIENTO</strong>
          </div>
          <div className="hero-art__axis" />
          <div className="hero-art__coordinate">
            DISEÑO PREMIUM
            <br />
            ENFOQUE COMERCIAL
          </div>
        </div>
      </div>

      <div className="hero-bottom-line container">
        <span>ESTRATEGIA / DISEÑO / CRECIMIENTO</span>
        <span>
          DESCUBRÍ LO QUE PODEMOS LOGRAR <ArrowDown size={13} />
        </span>
      </div>
    </section>
  );
}
