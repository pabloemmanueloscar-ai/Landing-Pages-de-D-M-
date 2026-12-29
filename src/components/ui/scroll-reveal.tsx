"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMediaPreferences } from "@site/hooks/use-media-preferences";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  selector?: string;
  y?: number;
};

export function ScrollReveal({
  children,
  className = "",
  stagger = 0.08,
  selector,
  y = 26,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, ready } = useMediaPreferences();

  useEffect(() => {
    if (!ready || reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    async function init(el: HTMLDivElement) {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const targets = selector ? el.querySelectorAll(selector) : el;
        gsap.fromTo(
          targets,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            stagger: selector ? stagger : 0,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          },
        );
      }, el);

      revert = () => ctx.revert();
    }

    init(container);

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [ready, reducedMotion, selector, stagger, y]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
