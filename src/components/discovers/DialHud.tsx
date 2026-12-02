"use client";

import React, { useEffect, useRef } from "react";
import { useLenis } from "@/hooks/useLenis";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface DialHudProps {
  visible: boolean;
  targetAngle: number; // Afternoon: 0..120, Evening: 240..360
  targetAngleRef?: React.RefObject<number>;
  activeChapter: "afternoon" | "evening";
  afternoonLabel: string;
  eveningLabel: string;
}

const TICK_ANGLES = Array.from({ length: 24 }, (_, i) => i * 15);

/**
 * Fixed clock widget at bottom-centre + crossfading chapter label at bottom-left.
 * Hand rotation is smoothed with lerp 0.1 inside one rAF loop (only while visible).
 * Clicking the clock smooth-scrolls via Lenis (1.4s, ease-in-out) to the next chapter or CTA.
 */
export function DialHud({
  visible,
  targetAngle,
  targetAngleRef: externalAngleRef,
  activeChapter,
  afternoonLabel,
  eveningLabel,
}: DialHudProps) {
  const lenis = useLenis();
  const prefersReducedMotion = usePrefersReducedMotion();
  const needleRef = useRef<SVGLineElement>(null);
  const currentAngleRef = useRef(targetAngle);
  const targetAngleRef = useRef(targetAngle);

  useEffect(() => {
    targetAngleRef.current = targetAngle;
    if (prefersReducedMotion && needleRef.current) {
      currentAngleRef.current = targetAngle;
      needleRef.current.setAttribute(
        "transform",
        `rotate(${targetAngle} 30 30)`
      );
    }
  }, [targetAngle, prefersReducedMotion]);

  useEffect(() => {
    if (!visible || prefersReducedMotion) return;

    let rafId = 0;
    const tick = () => {
      const target = externalAngleRef ? externalAngleRef.current : targetAngleRef.current;
      const diff = target - currentAngleRef.current;
      currentAngleRef.current += diff * 0.12;

      if (needleRef.current) {
        needleRef.current.setAttribute(
          "transform",
          `rotate(${currentAngleRef.current.toFixed(2)} 30 30)`
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, prefersReducedMotion, externalAngleRef]);

  const handleJumpNext = () => {
    const targetId =
      activeChapter === "afternoon" ? "#chapter-evening" : "#closing-ring";
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    if (lenis && !prefersReducedMotion) {
      lenis.scrollTo(targetEl as HTMLElement, {
        duration: 1.4,
        easing: (t) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
      });
    } else {
      targetEl.scrollIntoView({ behavior: "auto" });
    }
  };

  return (
    <div
      aria-hidden={!visible}
      className={`pointer-events-none fixed inset-0 z-40 hidden transition-opacity duration-400 md:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Bottom-left crossfading chapter label (400ms) */}
      <div className="fixed bottom-7 left-7">
        <span
          className={`absolute left-0 bottom-0 whitespace-nowrap font-sans text-[8px] uppercase tracking-[0.2em] text-white/80 transition-opacity duration-400 ${
            activeChapter === "afternoon" ? "opacity-100" : "opacity-0"
          }`}
        >
          {afternoonLabel}
        </span>
        <span
          className={`absolute left-0 bottom-0 whitespace-nowrap font-sans text-[8px] uppercase tracking-[0.2em] text-white/80 transition-opacity duration-400 ${
            activeChapter === "evening" ? "opacity-100" : "opacity-0"
          }`}
        >
          {eveningLabel}
        </span>
      </div>

      {/* Bottom-center interactive clock widget */}
      <button
        type="button"
        onClick={handleJumpNext}
        tabIndex={visible ? 0 : -1}
        aria-label="Jump to next chapter"
        className={`fixed bottom-6 left-1/2 flex h-[60px] w-[60px] -translate-x-1/2 items-center justify-center border border-white/25 bg-black/50 backdrop-blur-xs transition-colors duration-250 hover:border-white/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
          visible ? "pointer-events-auto cursor-pointer" : "pointer-events-none"
        }`}
      >
        <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
          {TICK_ANGLES.map((deg) => (
            <line
              key={deg}
              x1="30"
              y1="4"
              x2="30"
              y2={deg % 90 === 0 ? "9" : "7"}
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1"
              transform={`rotate(${deg} 30 30)`}
            />
          ))}
          <line
            ref={needleRef}
            x1="30"
            y1="30"
            x2="30"
            y2="11"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            transform={`rotate(${targetAngle} 30 30)`}
          />
          <circle cx="30" cy="30" r="2" fill="#FFFFFF" />
        </svg>
      </button>
    </div>
  );
}
