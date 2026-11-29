"use client";

import { useSyncExternalStore } from "react";

/**
 * SSR-safe media query listener hook using useSyncExternalStore.
 * Eliminates cascading renders and guarantees hydration safety.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (callback) => {
      if (typeof window === "undefined") return () => {};
      const media = window.matchMedia(query);
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    () => (typeof window !== "undefined" ? window.matchMedia(query).matches : false),
    () => false // server snapshot
  );
}
