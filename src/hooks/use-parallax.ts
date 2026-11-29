"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface ParallaxOptions {
  targetRef: React.RefObject<HTMLElement | null>;
  speed?: number; // 1 = normal, > 1 = faster, < 1 = slower
  offset?: number;
}

/**
 * Applies a smooth scroll-driven vertical parallax translation via transform only.
 */
export function useParallax({ targetRef, speed = 1, offset = 60 }: ParallaxOptions): void {
  useGSAP(
    () => {
      const element = targetRef.current;
      if (!element) return;

      const delta = (speed - 1) * offset;
      const animation = gsap.fromTo(
        element,
        { y: -delta },
        {
          y: delta,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      return () => {
        animation.kill();
      };
    },
    { dependencies: [speed, offset], scope: targetRef }
  );
}

