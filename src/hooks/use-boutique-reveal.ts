"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface BoutiqueRevealOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Handles entrance animations for Boutique section:
 * left collage backdrop, product card float-in, and right text column reveal.
 */
export function useBoutiqueReveal({ containerRef }: BoutiqueRevealOptions): void {
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
          toggleActions: "play none none none",
        },
        defaults: { ease: "power3.out" },
      });

      timeline
        .fromTo(
          ".boutique-collage-item",
          { opacity: 0, scale: 0.95, y: 25 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.1 }
        )
        .fromTo(
          ".boutique-product-card",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          ".boutique-text-col",
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.8 },
          "-=0.6"
        );
    },
    { scope: containerRef }
  );
}

