"use client";

import React, { createContext, useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

let globalLenis: Lenis | null = null;
const listeners = new Set<() => void>();

function setGlobalLenis(instance: Lenis | null) {
  globalLenis = instance;
  listeners.forEach((listener) => listener());
}

export function subscribeToLenis(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

export function getLenisSnapshot(): Lenis | null {
  return globalLenis;
}

export interface SmoothScrollContextValue {
  getLenis: () => Lenis | null;
}

export const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  getLenis: () => globalLenis,
});

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * SmoothScrollProvider
 * - Initializes Lenis smooth scrolling in a client component
 * - Binds Lenis's RAF directly to GSAP's shared ticker
 * - Binds lenis scroll events to ScrollTrigger.update()
 * - Disables smooth scrolling when prefers-reduced-motion is active
 * - Destroys cleanly on unmount to prevent memory leaks in React Strict Mode
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    registerGsapPlugins();

    if (prefersReducedMotion) {
      setGlobalLenis(null);
      return;
    }

    const lenisInstance = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: false,
    });

    // Notify ScrollTrigger whenever Lenis scrolls
    lenisInstance.on("scroll", ScrollTrigger.update);

    // Single RAF loop: Lenis driven by GSAP ticker
    const tickerCallback = (time: number) => {
      lenisInstance.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    setGlobalLenis(lenisInstance);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenisInstance.destroy();
      setGlobalLenis(null);
    };
  }, [prefersReducedMotion]);

  return (
    <SmoothScrollContext.Provider value={{ getLenis: () => globalLenis }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
