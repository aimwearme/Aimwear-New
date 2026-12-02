"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { AimwearLogo } from "@/components/ui/aimwear-logo";

/**
 * Editorial fluid preloader.
 * Features the official AIMWEAR emblem filling up like liquid from 1% to 100%
 * with real-time numeric counter before smoothly fading out.
 */
export function Preloader() {
  const pathname = usePathname();
  const isLoaded = useAppStore((state) => state.isLoaded);
  const setLoaded = useAppStore((state) => state.setLoaded);
  const [progress, setProgress] = useState(1);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    // Subpages or reduced-motion: dismiss immediately
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isHome || prefersReduced) {
      setLoaded(true);
      return;
    }

    if (isLoaded) return;

    // Fluid progress simulation from 1 to 100%
    const startTime = performance.now();
    const duration = 1200; // 1.2s smooth fluid fill

    let animationFrameId: number;

    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const ratio = Math.min(1, elapsed / duration);
      // Cubic ease-out curve for natural liquid momentum
      const easeOut = 1 - Math.pow(1 - ratio, 3);
      const currentVal = Math.max(1, Math.min(100, Math.round(easeOut * 100)));

      setProgress(currentVal);

      if (ratio < 1) {
        animationFrameId = requestAnimationFrame(tick);
      } else {
        // Hold at 100% briefly, then fade out
        setTimeout(() => {
          setIsFadingOut(true);
          setTimeout(() => {
            setLoaded(true);
          }, 450);
        }, 200);
      }
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isHome, isLoaded, setLoaded]);

  // Completely bypass on subpages or once dismissed
  if (!isHome || isLoaded) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[var(--z-preloader)] flex flex-col items-center justify-center bg-white text-black transition-opacity duration-500 ease-[var(--ease-cinematic)] ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">
        {/* Fluid Filling Logo Container */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 select-none">
          {/* Base Unfilled Logo (Light Gray Outline) */}
          <AimwearLogo className="w-full h-full text-neutral-200" />

          {/* Liquid Fill Layer (Black, rising from bottom to top) */}
          <div
            className="absolute bottom-0 left-0 right-0 overflow-hidden"
            style={{
              height: `${progress}%`,
              transition: "height 60ms linear",
            }}
          >
            {/* Exactly aligned filled logo anchored to bottom */}
            <div className="absolute bottom-0 left-0 w-28 h-28 sm:w-32 sm:h-32">
              <AimwearLogo className="w-full h-full text-black" />
            </div>

            {/* Subtle Liquid Meniscus Wave Glow at the Waterline */}
            {progress > 2 && progress < 98 && (
              <div className="absolute top-0 left-0 right-0 -translate-y-1/2 h-1 bg-black/20 blur-[0.5px]" />
            )}
          </div>
        </div>

        {/* Branding & Percentage Metric */}
        <div className="flex flex-col items-center mt-7 gap-1.5 select-none">
          <span className="font-display tracking-[0.24em] text-xs uppercase text-black font-medium">
            AIMWEAR
          </span>
          <span className="font-sans text-[11px] tracking-widest text-neutral-500 font-light tabular-nums">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
