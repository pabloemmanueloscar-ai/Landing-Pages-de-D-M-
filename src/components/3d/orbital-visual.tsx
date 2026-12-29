"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const OrbitalCanvas = dynamic(() => import("./orbital-canvas"), { ssr: false });

export function OrbitalVisual() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = "connection" in navigator && Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const updatePreference = () => setMotionAllowed(!reducedMotion.matches && !saveData);
    updatePreference();
    reducedMotion.addEventListener("change", updatePreference);
    return () => reducedMotion.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!host || !motionAllowed) return;
    const observer = new IntersectionObserver(([entry]) => setNearViewport(Boolean(entry?.isIntersecting)), {
      rootMargin: "120px",
      threshold: 0.01,
    });
    observer.observe(host);
    return () => observer.disconnect();
  }, [host, motionAllowed]);

  return (
    <div className="orbital-visual" ref={setHost} aria-hidden="true">
      <div className="orbital-visual__glow" />
      <div className="orbital-fallback">
        <span className="orbital-fallback__ring orbital-fallback__ring--one" />
        <span className="orbital-fallback__ring orbital-fallback__ring--two" />
        <span className="orbital-fallback__ring orbital-fallback__ring--three" />
        <span className="orbital-fallback__sphere" />
      </div>
      {motionAllowed && nearViewport ? <div className="orbital-visual__canvas"><OrbitalCanvas /></div> : null}
    </div>
  );
}
