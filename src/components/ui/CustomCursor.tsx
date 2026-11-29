"use client";

import React, { useEffect, useRef } from "react";
import { useAppStore } from "@/store/useAppStore";
import { useIsTouch } from "@/hooks/useIsTouch";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * CustomCursor Skeleton
 * - Smooth pointer tracker driven by requestAnimationFrame
 * - Auto-disabled on touch devices and reduced-motion environments
 * - Responsive to Zustand cursorVariant states ('default', 'hover', etc.)
 * - Zero decorative styling (structural foundation only)
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();
  const prefersReducedMotion = usePrefersReducedMotion();
  const cursorVariant = useAppStore((state) => state.cursorVariant);
  const cursorText = useAppStore((state) => state.cursorText);

  useEffect(() => {
    // Disable on touch devices or if user requested reduced motion
    if (isTouch || prefersReducedMotion) {
      document.body.classList.remove("custom-cursor-active");
      return;
    }

    document.body.classList.add("custom-cursor-active");

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const renderLoop = () => {
      // Linear interpolation for smooth trailing
      currentX += (mouseX - currentX) * 0.2;
      currentY += (mouseY - currentY) * 0.2;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [isTouch, prefersReducedMotion]);

  if (isTouch || prefersReducedMotion || cursorVariant === "hidden") {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-variant={cursorVariant}
      className="pointer-events-none fixed top-0 left-0 z-[var(--z-cursor)] will-change-transform"
      style={{ transform: "translate3d(-100px, -100px, 0)" }}
    >
      {/* Structural cursor node (no decorative styling) */}
      <div className="relative -top-1/2 -left-1/2">
        {cursorText && <span className="text-xs">{cursorText}</span>}
      </div>
    </div>
  );
}

