import { ArrowDownRight, Check } from "lucide-react";
import { differentiators } from "@site/data/studio";
import { ScrollReveal } from "@site/components/ui/scroll-reveal";
import { SectionHeading } from "@site/components/ui/section-heading";

export function DifferentialsSection() {
  return (
    <section className="differentials-section section-pad" aria-labelledby="differentials-title">
      <div className="container differentials-layout">
        <div className="differentials-intro">
          <SectionHeading
            eyebrow="POR QUÉ ELEGIRNOS"
            number="06"
            title="No hacemos webs comunes. Creamos presencia."
            titleId="differentials-title"
            description="Cada decisión busca que tu marca luzca clara, profesional y coherente con tu forma de trabajar."
          />
          <div className="differentials-marker">
            <span>&lt;D || M/&gt;</span>
            <ArrowDownRight size={18} aria-hidden="true" />
          </div>
        </div>

        <ScrollReveal className="differentials-list" selector=".differential-row" stagger={0.055}>
          {differentiators.map((item, index) => (
            <div className="differential-row" key={item}>
              <span className="differential-row__number">0{index + 1}</span>
              <span className="differential-row__check">
                <Check size={13} aria-hidden="true" />
              </span>
              <p>{item}</p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
