"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface HeritageRevealOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Staggers entrance and attaches parallax drift to floating constellation images
 * in the Heritage section.
 */
export function useHeritageReveal({ containerRef }: HeritageRevealOptions): void {
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const images = container.querySelectorAll<HTMLElement>(".heritage-float-item");
      images.forEach((img, i) => {
        const speed = parseFloat(img.dataset.speed || "1");
        const delta = (speed - 1) * 80;

        // Entrance
        gsap.fromTo(
          img,
          { opacity: 0, scale: 0.92, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            delay: i * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );

        // Continuous parallax scrub
        gsap.fromTo(
          img,
          { y: -delta },
          {
            y: delta,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );
}

