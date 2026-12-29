"use client";

import { useCallback, useRef, type PointerEvent } from "react";

type TiltOptions = {
  maxTilt?: number;
  disabled?: boolean;
};

export function useTilt({ maxTilt = 5, disabled = false }: TiltOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (disabled || event.pointerType === "touch") return;
      const element = ref.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;

      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        element.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
        element.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
        element.style.setProperty("--glow-x", `${(px * 100).toFixed(1)}%`);
        element.style.setProperty("--glow-y", `${(py * 100).toFixed(1)}%`);
        element.style.setProperty("--glow-opacity", "1");
      });
    },
    [disabled, maxTilt],
  );

  const onPointerLeave = useCallback(() => {
    const element = ref.current;
    if (!element) return;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    element.style.setProperty("--tilt-x", "0deg");
    element.style.setProperty("--tilt-y", "0deg");
    element.style.setProperty("--glow-opacity", "0");
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
