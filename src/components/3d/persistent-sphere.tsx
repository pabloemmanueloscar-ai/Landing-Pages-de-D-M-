"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useMediaPreferences } from "@site/hooks/use-media-preferences";
import { useWebGLSupport } from "@site/hooks/use-webgl-support";
import { createInitialRigState, sampleRigAtProgress } from "./sphere-rig";

const PersistentSphereCanvas = dynamic(() => import("./persistent-sphere-canvas"), {
  ssr: false,
});

export function PersistentSphere() {
  const rigRef = useRef(createInitialRigState());
  const fallbackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);

  const webglSupported = useWebGLSupport();
  const prefs = useMediaPreferences();

  const shouldRenderWebGL =
    prefs.ready &&
    webglSupported === true &&
    !contextLost &&
    !prefs.reducedMotion &&
    !prefs.saveData;

  useEffect(() => {
    if (!prefs.ready) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function bindScrollRig() {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const mainEl = document.getElementById("main-content");
      if (!mainEl) return;

      const applyState = (progress: number) => {
        rigRef.current.progress = progress;
        const sampled = sampleRigAtProgress(progress, prefs.isMobile);
        rigRef.current.x = sampled.x;
        rigRef.current.y = sampled.y;
        rigRef.current.z = sampled.z;
        rigRef.current.scale = sampled.scale;
        rigRef.current.rotX = sampled.rotX;
        rigRef.current.rotY = sampled.rotY;
        rigRef.current.rotZ = sampled.rotZ;
        rigRef.current.ringSpread = sampled.ringSpread;
        rigRef.current.wireframeOpacity = sampled.wireframeOpacity;
        rigRef.current.glowIntensity = sampled.glowIntensity;
        rigRef.current.coreOpacity = sampled.coreOpacity;

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
        }

        // CSS fallback sphere subtly mirrors ScrollTrigger choreography when WebGL is unavailable
        if (fallbackRef.current && !prefs.reducedMotion) {
          const offsetX = sampled.x * (prefs.isMobile ? 22 : 16);
          const offsetY = -sampled.y * 20;
          const rotateDeg = sampled.rotY * 14;
          fallbackRef.current.style.setProperty("--fb-x", `${offsetX.toFixed(1)}%`);
          fallbackRef.current.style.setProperty("--fb-y", `${offsetY.toFixed(1)}%`);
          fallbackRef.current.style.setProperty("--fb-scale", sampled.scale.toFixed(3));
          fallbackRef.current.style.setProperty("--fb-rot", `${rotateDeg.toFixed(1)}deg`);
        }
      };

      applyState(0);

      const trigger = ScrollTrigger.create({
        trigger: mainEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => applyState(self.progress),
      });

      const handlePointer = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const nx = (event.clientX / window.innerWidth) * 2 - 1;
        const ny = -((event.clientY / window.innerHeight) * 2 - 1);
        rigRef.current.pointerX = nx;
        rigRef.current.pointerY = ny;
      };

      if (!prefs.reducedMotion && !prefs.isTouch) {
        window.addEventListener("pointermove", handlePointer, { passive: true });
      }

      cleanup = () => {
        trigger.kill();
        window.removeEventListener("pointermove", handlePointer);
      };
    }

    bindScrollRig();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [prefs.ready, prefs.isMobile, prefs.reducedMotion, prefs.isTouch]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" ref={progressBarRef} />
      </div>

      <div
        className={`persistent-sphere-stage${shouldRenderWebGL ? " is-webgl" : " is-fallback"}`}
        aria-hidden="true"
      >
        <div className="persistent-sphere-stage__vignette" />

        {/* Graceful SVG/CSS fallback when WebGL is loading, unavailable, or reduced motion is preferred */}
        <div className="sphere-fallback" ref={fallbackRef}>
          <div className="sphere-fallback__halo" />
          <svg className="sphere-fallback__svg" viewBox="0 0 600 600" fill="none">
            <defs>
              <radialGradient id="sf-core" cx="36%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#9A7BFF" stopOpacity="0.88" />
                <stop offset="38%" stopColor="#3B2985" stopOpacity="0.92" />
                <stop offset="76%" stopColor="#12162E" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#090B12" stopOpacity="1" />
              </radialGradient>
              <linearGradient id="sf-ring-a" x1="0" y1="0" x2="600" y2="600" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#36A8FF" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#815CFF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#36A8FF" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="sf-ring-b" x1="600" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#815CFF" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#36A8FF" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <g className="sphere-fallback__orbits">
              <ellipse cx="300" cy="300" rx="235" ry="74" transform="rotate(-24 300 300)" stroke="url(#sf-ring-a)" strokeWidth="1.4" />
              <ellipse cx="300" cy="300" rx="268" ry="96" transform="rotate(34 300 300)" stroke="url(#sf-ring-b)" strokeWidth="1.1" strokeDasharray="8 6" />
              <ellipse cx="300" cy="300" rx="198" ry="56" transform="rotate(72 300 300)" stroke="#C8E4FF" strokeOpacity="0.38" strokeWidth="1" />
            </g>
            <circle cx="300" cy="300" r="138" fill="url(#sf-core)" stroke="#815CFF" strokeOpacity="0.42" strokeWidth="1.2" />
            <circle cx="300" cy="300" r="144" stroke="#36A8FF" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 9" />
          </svg>
        </div>

        {shouldRenderWebGL ? (
          <div className="persistent-sphere-stage__canvas">
            <PersistentSphereCanvas
              rigRef={rigRef}
              isMobile={prefs.isMobile}
              onContextLost={() => setContextLost(true)}
            />
          </div>
        ) : null}
      </div>
    </>
  );
}
