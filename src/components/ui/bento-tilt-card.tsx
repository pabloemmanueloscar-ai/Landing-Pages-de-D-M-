"use client";

import type { ReactNode } from "react";
import { useMediaPreferences } from "@site/hooks/use-media-preferences";
import { useTilt } from "@site/hooks/use-tilt";
import { requestServiceSelection } from "@site/lib/whatsapp";
import type { ContactValues } from "@site/lib/schemas/contact";

type BentoTiltCardProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  serviceOption?: ContactValues["service"];
  maxTilt?: number;
};

export function BentoTiltCard({
  children,
  className = "",
  href,
  serviceOption,
  maxTilt = 4.5,
}: BentoTiltCardProps) {
  const { reducedMotion, isTouch } = useMediaPreferences();
  const { ref, onPointerMove, onPointerLeave } = useTilt({
    maxTilt,
    disabled: reducedMotion || isTouch,
  });

  const handleClick = () => {
    if (serviceOption) {
      requestServiceSelection(serviceOption);
    }
  };

  if (href) {
    return (
      <div
        ref={ref}
        className={`bento-tilt ${className}`.trim()}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <a className="bento-tilt__inner" href={href} onClick={handleClick}>
          <span className="bento-tilt__glow" aria-hidden="true" />
          <span className="bento-tilt__sheen" aria-hidden="true" />
          {children}
        </a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`bento-tilt ${className}`.trim()}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="bento-tilt__inner">
        <span className="bento-tilt__glow" aria-hidden="true" />
        <span className="bento-tilt__sheen" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
