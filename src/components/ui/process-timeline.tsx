"use client";

import { useEffect, useRef, useState } from "react";
import { processSteps } from "@site/data/studio";
import { useMediaPreferences } from "@site/hooks/use-media-preferences";

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { reducedMotion, ready } = useMediaPreferences();

  useEffect(() => {
    if (!ready) return;
    const container = sectionRef.current;
    if (!container) return;

    if (reducedMotion) {
      if (railFillRef.current) {
        railFillRef.current.style.transform = "scaleY(1)";
      }
      setActiveIndex(processSteps.length - 1);
      return;
    }

    let cancelled = false;
    let revert: (() => void) | undefined;

    async function initScroll(el: HTMLDivElement) {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 68%",
          end: "bottom 62%",
          scrub: 0.45,
          onUpdate: (self) => {
            if (railFillRef.current) {
              railFillRef.current.style.transform = `scaleY(${self.progress.toFixed(4)})`;
            }
            const nextIdx = Math.min(
              processSteps.length - 1,
              Math.floor(self.progress * processSteps.length),
            );
            setActiveIndex(nextIdx);
          },
        });

        const cards = el.querySelectorAll(".timeline-step");
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0.35, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 82%",
                once: true,
              },
            },
          );
        });
      }, el);

      revert = () => ctx.revert();
    }

    initScroll(container);

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [ready, reducedMotion]);

  const activeStep = processSteps[activeIndex] ?? processSteps[0];

  return (
    <div className="process-timeline" ref={sectionRef}>
      <aside className="process-summary" aria-live="polite">
        <span className="process-summary__badge">
          ETAPA {activeStep.number} / 0{processSteps.length}
        </span>
        <div className="process-summary__index">{activeStep.number}</div>
        <h3>{activeStep.title}</h3>
        <p>{activeStep.copy}</p>
        <div className="process-summary__deliverable">
          <small>ENTREGABLE CLAVE</small>
          <strong>{activeStep.deliverable}</strong>
        </div>
        <div className="process-dots" role="tablist" aria-label="Seleccionar etapa del proceso">
          {processSteps.map((step, index) => (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-label={`Etapa ${step.number}: ${step.title}`}
              className={`process-dot${activeIndex === index ? " is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </aside>

      <div className="timeline-list">
        <div className="timeline-rail" aria-hidden="true">
          <div className="timeline-rail__fill" ref={railFillRef} />
        </div>
        {processSteps.map((step, index) => {
          const isCurrent = index === activeIndex;
          const isReached = index <= activeIndex;
          return (
            <article
              key={step.number}
              className={`timeline-step${isCurrent ? " is-current" : ""}${isReached ? " is-reached" : ""}`}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveIndex(index);
                }
              }}
              tabIndex={0}
              role="button"
              aria-pressed={isCurrent}
            >
              <span className="timeline-step__node" aria-hidden="true" />
              <div className="timeline-step__card">
                <div className="timeline-step__top">
                  <span className="timeline-step__num">{step.number}</span>
                  <span className="timeline-step__focus">{step.focus}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
                <div className="timeline-step__deliverable">
                  <span>{step.deliverable}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
