"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface MenuRevealOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
  isOpen: boolean;
}

/**
 * Handles staggered reveal animation of menu items when the menu overlay opens.
 */
export function useMenuReveal({ containerRef, isOpen }: MenuRevealOptions): void {
  useGSAP(
    () => {
      if (!isOpen || !containerRef.current) return;

      const links = containerRef.current.querySelectorAll(".menu-reveal-item");
      if (!links.length) return;

      gsap.fromTo(
        links,
        {
          opacity: 0,
          y: 24,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.2,
        }
      );
    },
    { dependencies: [isOpen], scope: containerRef }
  );
}

