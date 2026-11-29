"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface EditorialRevealOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Handles scroll-triggered entrance animations for the Editorial section:
 * text block fade-in and images sliding in smoothly with slight vertical offset.
 */
export function useEditorialReveal({ containerRef }: EditorialRevealOptions): void {
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const items = container.querySelectorAll(".editorial-reveal");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    },
    { scope: containerRef }
  );
}

