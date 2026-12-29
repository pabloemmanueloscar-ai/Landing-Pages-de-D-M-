import type { OrbitalKeyframe } from "@site/types/site";

export type OrbitalRigState = {
  progress: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  ringSpread: number;
  wireframeOpacity: number;
  glowIntensity: number;
  coreOpacity: number;
  pointerX: number;
  pointerY: number;
};

export const ORBITAL_KEYFRAMES: readonly OrbitalKeyframe[] = [
  // Hero — right column focal hero centerpiece
  {
    progress: 0.0,
    x: 1.72,
    y: 0.06,
    z: 0.0,
    scale: 1.12,
    rotX: 0.14,
    rotY: 0.0,
    rotZ: 0.06,
    ringSpread: 1.0,
    wireframeOpacity: 0.22,
    glowIntensity: 1.0,
    coreOpacity: 0.96,
  },
  // About — pulls slightly left, calmer presence behind editorial layout
  {
    progress: 0.14,
    x: -1.95,
    y: 0.1,
    z: -0.9,
    scale: 0.78,
    rotX: 0.35,
    rotY: 1.4,
    rotZ: -0.18,
    ringSpread: 1.14,
    wireframeOpacity: 0.28,
    glowIntensity: 0.75,
    coreOpacity: 0.62,
  },
  // Services (Bento) — upper right luminous lattice
  {
    progress: 0.29,
    x: 2.15,
    y: 0.32,
    z: -0.75,
    scale: 0.86,
    rotX: -0.22,
    rotY: 2.9,
    rotZ: 0.25,
    ringSpread: 1.28,
    wireframeOpacity: 0.34,
    glowIntensity: 0.82,
    coreOpacity: 0.56,
  },
  // Projects — atmospheric back-center depth behind mockups
  {
    progress: 0.45,
    x: 0.4,
    y: -0.22,
    z: -1.5,
    scale: 0.72,
    rotX: 0.42,
    rotY: 4.3,
    rotZ: -0.12,
    ringSpread: 1.38,
    wireframeOpacity: 0.2,
    glowIntensity: 0.55,
    coreOpacity: 0.4,
  },
  // Sectors — balanced left flank
  {
    progress: 0.58,
    x: -2.05,
    y: -0.05,
    z: -0.8,
    scale: 0.82,
    rotX: -0.18,
    rotY: 5.5,
    rotZ: 0.19,
    ringSpread: 1.2,
    wireframeOpacity: 0.3,
    glowIntensity: 0.7,
    coreOpacity: 0.55,
  },
  // Process (5 stages) — centered orbital compass
  {
    progress: 0.71,
    x: 0.0,
    y: 0.08,
    z: -0.95,
    scale: 1.04,
    rotX: 0.52,
    rotY: 6.9,
    rotZ: 0.0,
    ringSpread: 1.46,
    wireframeOpacity: 0.32,
    glowIntensity: 0.85,
    coreOpacity: 0.46,
  },
  // Differentials & FAQ — right graceful orbit
  {
    progress: 0.84,
    x: 2.1,
    y: -0.14,
    z: -0.95,
    scale: 0.74,
    rotX: -0.25,
    rotY: 8.1,
    rotZ: -0.22,
    ringSpread: 1.18,
    wireframeOpacity: 0.24,
    glowIntensity: 0.65,
    coreOpacity: 0.46,
  },
  // Packages & Contact — glowing horizon equilibrium
  {
    progress: 1.0,
    x: 1.65,
    y: 0.24,
    z: -0.55,
    scale: 0.92,
    rotX: 0.18,
    rotY: 9.4,
    rotZ: 0.1,
    ringSpread: 1.15,
    wireframeOpacity: 0.26,
    glowIntensity: 0.9,
    coreOpacity: 0.62,
  },
] as const;

export function createInitialRigState(): OrbitalRigState {
  const first = ORBITAL_KEYFRAMES[0];
  return {
    progress: 0,
    x: first.x,
    y: first.y,
    z: first.z,
    scale: first.scale,
    rotX: first.rotX,
    rotY: first.rotY,
    rotZ: first.rotZ,
    ringSpread: first.ringSpread,
    wireframeOpacity: first.wireframeOpacity,
    glowIntensity: first.glowIntensity,
    coreOpacity: first.coreOpacity,
    pointerX: 0,
    pointerY: 0,
  };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

export function sampleRigAtProgress(progress: number, isMobile: boolean): Omit<OrbitalKeyframe, "progress"> {
  const clamped = Math.max(0, Math.min(1, progress));
  let start = ORBITAL_KEYFRAMES[0];
  let end = ORBITAL_KEYFRAMES[ORBITAL_KEYFRAMES.length - 1];

  for (let i = 0; i < ORBITAL_KEYFRAMES.length - 1; i += 1) {
    const a = ORBITAL_KEYFRAMES[i];
    const b = ORBITAL_KEYFRAMES[i + 1];
    if (clamped >= a.progress && clamped <= b.progress) {
      start = a;
      end = b;
      break;
    }
  }

  const span = Math.max(0.0001, end.progress - start.progress);
  const t = smoothstep((clamped - start.progress) / span);

  const mobileDamp = isMobile ? 0.18 : 1;
  const mobileScale = isMobile ? 0.66 : 1;
  const mobileYShift = isMobile ? lerp(0.55, 0.0, Math.min(1, clamped * 3)) : 0;

  return {
    x: lerp(start.x, end.x, t) * mobileDamp,
    y: lerp(start.y, end.y, t) + mobileYShift,
    z: lerp(start.z, end.z, t) - (isMobile ? 0.8 : 0),
    scale: lerp(start.scale, end.scale, t) * mobileScale,
    rotX: lerp(start.rotX, end.rotX, t),
    rotY: lerp(start.rotY, end.rotY, t),
    rotZ: lerp(start.rotZ, end.rotZ, t),
    ringSpread: lerp(start.ringSpread, end.ringSpread, t),
    wireframeOpacity: lerp(start.wireframeOpacity, end.wireframeOpacity, t) * (isMobile ? 0.72 : 1),
    glowIntensity: lerp(start.glowIntensity, end.glowIntensity, t) * (isMobile ? 0.7 : 1),
    coreOpacity: lerp(start.coreOpacity, end.coreOpacity, t) * (isMobile ? 0.58 : 1),
  };
}
