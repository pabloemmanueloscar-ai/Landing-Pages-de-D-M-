import { describe, expect, it } from "vitest";
import { ORBITAL_KEYFRAMES, sampleRigAtProgress } from "./sphere-rig";

describe("sphere-rig", () => {
  it("matches the hero keyframe at progress 0 on desktop", () => {
    const start = sampleRigAtProgress(0, false);
    expect(start.x).toBeCloseTo(ORBITAL_KEYFRAMES[0].x, 4);
    expect(start.scale).toBeCloseTo(ORBITAL_KEYFRAMES[0].scale, 4);
  });

  it("matches the contact keyframe at progress 1 on desktop", () => {
    const end = sampleRigAtProgress(1, false);
    const last = ORBITAL_KEYFRAMES[ORBITAL_KEYFRAMES.length - 1];
    expect(end.x).toBeCloseTo(last.x, 4);
    expect(end.y).toBeCloseTo(last.y, 4);
  });

  it("dampens horizontal offset and scale on mobile viewports", () => {
    const desktop = sampleRigAtProgress(0.29, false);
    const mobile = sampleRigAtProgress(0.29, true);
    expect(Math.abs(mobile.x)).toBeLessThan(Math.abs(desktop.x));
    expect(mobile.scale).toBeLessThan(desktop.scale);
  });

  it("clamps out-of-range progress values safely", () => {
    const under = sampleRigAtProgress(-2, false);
    const over = sampleRigAtProgress(4, false);
    expect(Number.isFinite(under.x)).toBe(true);
    expect(Number.isFinite(over.x)).toBe(true);
  });
});
