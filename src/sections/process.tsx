import { ArrowUpRight } from "lucide-react";
import { ProcessTimeline } from "@site/components/ui/process-timeline";
import { SectionHeading } from "@site/components/ui/section-heading";

export function ProcessSection() {
  return (
    <section className="process-section section-pad" id="proceso" aria-labelledby="process-title">
      <div className="container">
        <div className="process-header">
          <SectionHeading
            eyebrow="CÓMO TRABAJAMOS"
            number="05"
            title="Cinco etapas. Resultados reales."
            titleId="process-title"
            description="Un método claro y transparente que transforma tu idea en una presencia digital adaptada a tu trabajo."
          />
          <a href="#contacto" className="text-link">
            Empezar una conversación <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <ProcessTimeline />

        <div className="process-foot">
          <span>01 DESCUBRIMIENTO → 02 PLANIFICACIÓN → 03 DISEÑO → 04 DESARROLLO → 05 LANZAMIENTO</span>
          <span>ALCANCE DEFINIDO ANTES DE EMPEZAR</span>
        </div>
      </div>
    </section>
  );
}
