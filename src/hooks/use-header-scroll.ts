"use client";

import { useState } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "@/lib/gsap";

export interface HeaderScrollState {
  isScrolled: boolean;
}

/**
 * Custom hook that observes scroll position relative to the hero section.
 * Returns true when the page has scrolled past 100vh.
 */
export function useHeaderScroll(): HeaderScrollState {
  const [isScrolled, setIsScrolled] = useState(false);

  useGSAP(() => {
    const trigger = ScrollTrigger.create({
      start: "top -80px",
      onUpdate: (self) => {
        const scrolled = self.scroll() > 80;
        setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return { isScrolled };
}

