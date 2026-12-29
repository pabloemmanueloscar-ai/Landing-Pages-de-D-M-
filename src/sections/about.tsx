import { ArrowUpRight, Command, MousePointer2 } from "lucide-react";
import { ScrollReveal } from "@site/components/ui/scroll-reveal";
import { SectionHeading } from "@site/components/ui/section-heading";

export function AboutSection() {
  return (
    <section className="about-section section-pad" id="estudio" aria-labelledby="about-title">
      <div className="container">
        <ScrollReveal className="about-section__layout" selector=".about-reveal" stagger={0.12}>
          <div className="about-section__intro about-reveal">
            <SectionHeading
              eyebrow="NUESTRA VISIÓN"
              number="01"
              title="Una página propia da presencia y confianza."
              titleId="about-title"
            />
            <p className="about-section__lead">
              Cuando una persona necesita un profesional o un comercio, antes de decidir
              busca información en internet. Una página propia permite <span>mostrar tu
              trabajo, explicar tus servicios y ofrecer una vía clara de contacto</span>
              las 24 horas. Ese enlace puede vivir en una tarjeta, un folleto, una
              etiqueta o una publicación mediante un código QR.
            </p>
            <div className="about-pillars">
              <div>
                <strong>01</strong>
                <span>Estás disponible cuando te buscan</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Presentás tus servicios sin confusión</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Transmitís una imagen profesional propia</span>
              </div>
            </div>
            <a href="#proceso" className="text-link">
              Conocé cómo trabajamos <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div
            className="about-interface about-reveal"
            aria-label="Representación de una propuesta de marca digital"
          >
            <div className="about-interface__top">
              <span className="window-dots">
                <i />
                <i />
                <i />
              </span>
              <span>IDENTIDAD / 001</span>
              <span>
                <Command size={13} aria-hidden="true" /> &lt;D || M/&gt;
              </span>
            </div>
            <div className="about-interface__canvas">
              <div className="about-interface__rail" aria-hidden="true">
                <span>01</span>
                <span>02</span>
                <span>03</span>
                <span className="rail-active">✳</span>
              </div>
              <div className="about-interface__content">
                <div className="about-interface__tiny">
                  ESTRATEGIA DE MARCA <span>●</span>
                </div>
                <div className="about-interface__headline">
                  Tu negocio,
                  <br />
                  <b>en primer nivel.</b>
                </div>
                <div className="about-interface__bars" aria-hidden="true">
                  <span style={{ width: "74%" }} />
                  <span style={{ width: "52%" }} />
                </div>
                <div className="about-interface__button">
                  MÁS CONSULTAS <ArrowUpRight size={12} aria-hidden="true" />
                </div>
                <div className="about-interface__cursor" aria-hidden="true">
                  <MousePointer2 size={18} fill="currentColor" />
                  <span>Tu marca</span>
                </div>
              </div>
              <span className="about-interface__measure">ALTO IMPACTO</span>
            </div>
            <div className="about-interface__bottom">
              <span>01 — MÁS CONFIANZA</span>
              <span>02 — MÁS PRESENCIA</span>
              <span>03 — MÁS INFORMACIÓN</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
