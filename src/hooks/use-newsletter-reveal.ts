"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface NewsletterRevealOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Handles scroll reveal for the newsletter overlay block.
 */
export function useNewsletterReveal({ containerRef }: NewsletterRevealOptions): void {
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      gsap.fromTo(
        ".newsletter-content",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: containerRef }
  );
}

