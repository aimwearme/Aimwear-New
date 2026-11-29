"use client";

import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface HeroScrollOptions {
  contentRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Scrubs opacity and translateY of hero content as user scrolls down.
 */
export function useHeroScroll({ contentRef }: HeroScrollOptions): void {
  useGSAP(
    () => {
      if (!contentRef.current) return;

      const trigger = ScrollTrigger.create({
        trigger: contentRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          if (!contentRef.current) return;
          const progress = self.progress;
          const opacity = Math.max(0, 1 - progress * 2.2);
          const y = -progress * 60;
          gsap.set(contentRef.current, { opacity, y });
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: contentRef }
  );
}

