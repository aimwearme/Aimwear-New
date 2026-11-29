"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { useAppStore } from "@/store/useAppStore";

interface HeroRevealOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Handles page-load entrance animation for the hero section:
 * eyebrow fade, masked H1 lines slide-up, and CTA button entrance.
 */
export function useHeroReveal({ containerRef }: HeroRevealOptions): void {
  const setLoaderProgress = useAppStore((state) => state.setLoaderProgress);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      // Complete preloader
      setLoaderProgress(100);

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.3,
      });

      timeline
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 15 },
          { opacity: 0.8, y: 0, duration: 0.6 }
        )
        .fromTo(
          ".hero-heading-line",
          { yPercent: 105 },
          { yPercent: 0, duration: 0.9, stagger: 0.12 },
          "-=0.3"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4"
        );
    },
    { scope: containerRef }
  );
}

