/**
 * AIMWEAR Easing Configurations
 * Standardized easing curves for cinematic motion, scroll scrubbing, and micro-interactions.
 */

export const EASING = {
  // Cinematic slow-decay curves
  cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
  outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOutExpo: "cubic-bezier(0.87, 0, 0.13, 1)",
  smooth: "cubic-bezier(0.25, 0.1, 0.25, 1)",

  // GSAP ease string aliases
  gsap: {
    cinematic: "power4.out",
    smooth: "power2.out",
    scrub: "none",
    dramatic: "expo.out",
    snap: "power3.inOut",
  },
} as const;

export const DURATIONS = {
  instant: 0.15,
  fast: 0.3,
  normal: 0.6,
  slow: 1.0,
  cinematic: 1.6,
} as const;

