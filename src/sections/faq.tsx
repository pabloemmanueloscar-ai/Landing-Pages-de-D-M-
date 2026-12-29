import { Plus } from "lucide-react";
import { faqs } from "@site/data/faqs";
import { SectionHeading } from "@site/components/ui/section-heading";

export function FAQSection() {
  return (
    <section className="faq-section section-pad" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-intro"><SectionHeading eyebrow="PREGUNTAS FRECUENTES" number="07" title="Antes de empezar." titleId="faq-title" description="Algunas respuestas útiles para dar los primeros pasos." /><a href="#contacto" className="faq-contact-link">¿Tenés otra consulta? <span>Hablemos <i aria-hidden="true">↗</i></span></a></div>
        <div className="faq-list">{faqs.map((item, index) => <details className="faq-item" key={item.question}><summary><span className="faq-item__number">0{index + 1}</span><span className="faq-item__question">{item.question}</span><span className="faq-item__toggle"><Plus size={16} aria-hidden="true" /></span></summary><div className="faq-item__answer"><p>{item.answer}</p></div></details>)}</div>
      </div>
    </section>
  );
}
