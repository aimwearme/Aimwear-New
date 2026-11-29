"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface NewsRevealOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Handles batch scroll entrance animation for news cards in the NewsSection.
 */
export function useNewsReveal({ containerRef }: NewsRevealOptions): void {
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      gsap.fromTo(
        ".news-card-item",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: containerRef }
  );
}

