"use client";

import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface MottoRevealOptions {
  sectionRef: React.RefObject<HTMLDivElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Animates the Motto section:
 * 1. Expands clip-path inset from inset(0 5vw) to inset(0 0vw) smoothly on scroll.
 * 2. Reveals masked heading lines with clipPath or yPercent.
 */
export function useMottoReveal({ sectionRef, contentRef }: MottoRevealOptions): void {
  useGSAP(
    () => {
      const section = sectionRef.current;
      const content = contentRef.current;
      if (!section || !content) return;

      // Scrubbed expansion from inset margins to full bleed
      const expandTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top 85%",
        end: "top 35%",
        scrub: true,
        onUpdate: (self) => {
          const margin = (1 - self.progress) * 5;
          section.style.clipPath = `inset(0 ${margin}vw)`;
        },
      });

      // Text reveal
      const textTrigger = ScrollTrigger.create({
        trigger: content,
        start: "top 75%",
        onEnter: () => {
          const lines = content.querySelectorAll(".motto-line");
          gsap.fromTo(
            lines,
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.15,
              ease: "power3.out",
            }
          );

          const sub = content.querySelector(".motto-subtitle");
          if (sub) {
            gsap.fromTo(
              sub,
              { opacity: 0, y: 20 },
              { opacity: 0.7, y: 0, duration: 0.7, delay: 0.35, ease: "power2.out" }
            );
          }
        },
      });

      return () => {
        expandTrigger.kill();
        textTrigger.kill();
      };
    },
    { scope: sectionRef }
  );
}

