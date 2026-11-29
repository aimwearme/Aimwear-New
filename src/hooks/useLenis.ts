"use client";

import { useSyncExternalStore } from "react";
import { subscribeToLenis, getLenisSnapshot } from "@/providers/SmoothScrollProvider";
import type Lenis from "lenis";

/**
 * Accesses the global Lenis smooth scroll instance using useSyncExternalStore.
 * Allows programmatic scrolling: `lenis?.scrollTo('#section', { offset: -100 })`
 */
export function useLenis(): Lenis | null {
  return useSyncExternalStore(subscribeToLenis, getLenisSnapshot, () => null);
}
