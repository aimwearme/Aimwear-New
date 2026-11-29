"use client";

import { useEffect, useState } from "react";

/**
 * Detects whether the primary input device is touch-based.
 * Guards custom cursor and hover-heavy micro-interactions from running on mobile/touch screens.
 */
export function useIsTouch(): boolean {
  const [isTouch, setIsTouch] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkTouch = () => {
      const hasTouchScreen =
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia("(pointer: coarse)").matches;
      setIsTouch(hasTouchScreen);
    };

    checkTouch();
  }, []);

  return isTouch;
}

