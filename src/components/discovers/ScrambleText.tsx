"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·×/";

interface ScrambleTextProps {
  text: string;
  trigger: boolean;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

/**
 * Scrambles characters through random glyphs then settles left-to-right once.
 * Keeps final text in initial HTML for SSR and disables scramble under reduced-motion.
 */
export function ScrambleText({
  text,
  trigger,
  delayMs = 0,
  durationMs = 700,
  className = "",
}: ScrambleTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [displayText, setDisplayText] = useState(text);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || !trigger || hasPlayedRef.current) return;
    hasPlayedRef.current = true;

    let rafId = 0;
    let timeoutId = 0;

    timeoutId = window.setTimeout(() => {
      const start = performance.now();
      const length = text.length;

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        // ease-out-expo settling
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const settledCount = Math.floor(eased * length);

        let next = "";
        for (let i = 0; i < length; i++) {
          const ch = text[i];
          if (ch === " " || ch === "·" || ch === "–" || ch === "%") {
            next += ch;
          } else if (i < settledCount) {
            next += ch;
          } else {
            next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
        }
        setDisplayText(next);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplayText(text);
        }
      };

      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [text, trigger, delayMs, durationMs, prefersReducedMotion]);

  return (
    <span className={className} aria-label={text}>
      {prefersReducedMotion ? text : displayText}
    </span>
  );
}
