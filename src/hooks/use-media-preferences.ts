"use client";

import { useEffect, useState } from "react";

export type MediaPreferences = {
  readonly reducedMotion: boolean;
  readonly saveData: boolean;
  readonly isMobile: boolean;
  readonly isTouch: boolean;
  readonly ready: boolean;
};

const INITIAL: MediaPreferences = {
  reducedMotion: false,
  saveData: false,
  isMobile: false,
  isTouch: false,
  ready: false,
};

export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = useState<MediaPreferences>(INITIAL);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");

    const update = () => {
      const connection = (
        navigator as Navigator & { connection?: { saveData?: boolean } }
      ).connection;
      setPrefs({
        reducedMotion: reducedMotionQuery.matches,
        saveData: Boolean(connection?.saveData),
        isMobile: mobileQuery.matches,
        isTouch: touchQuery.matches,
        ready: true,
      });
    };

    update();
    reducedMotionQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);
    touchQuery.addEventListener("change", update);

    return () => {
      reducedMotionQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
      touchQuery.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}
