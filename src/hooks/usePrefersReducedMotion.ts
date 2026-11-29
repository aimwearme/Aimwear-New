"use client";

import { useMediaQuery } from "./useMediaQuery";

/**
 * Returns true if the client has indicated a preference for reduced motion.
 * Used to conditionally disable Lenis smooth scrolling and heavy scrubbed sequences.
 */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

