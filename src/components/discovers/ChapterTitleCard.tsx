"use client";

import React from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ScrambleText } from "@/components/discovers/ScrambleText";

interface ChapterTitleCardProps {
  eyebrow: string;
  title: string;
  scrollPrompt: string;
  entered: boolean;
  cardRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Section 5.2: Chapter intro screen on pure black.
 * Entrance sequence (ease-out-expo):
 * 1. Small label scrambles 700ms once.
 * 2. Title words slide up from behind overflow-hidden mask (900ms, 80ms stagger).
 * 3. Mouse icon + "SCROLL TO EXPLORE" fade in after 600ms and pulse (2.4s loop).
 */
export function ChapterTitleCard({
  eyebrow,
  title,
  scrollPrompt,
  entered,
  cardRef,
}: ChapterTitleCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const words = title.split(" ");
  const show = prefersReducedMotion || entered;

  return (
    <div
      ref={cardRef}
      className="pointer-events-none absolute inset-0 z-20 flex h-full w-full flex-col items-center justify-center bg-black px-6 text-center will-change-transform"
    >
      {/* 1. Scrambled eyebrow */}
      {eyebrow && (
        <ScrambleText
          text={eyebrow}
          trigger={show}
          durationMs={700}
          className="mb-3 font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-white/70"
        />
      )}

      {/* 2. Word-by-word masked slide-up title */}
      <h2 className="flex max-w-4xl flex-wrap items-center justify-center gap-x-[0.28em] gap-y-1 font-display text-[clamp(1.6rem,4vw,3.2rem)] uppercase leading-[1.12] tracking-[0.04em] text-white">
        {words.map((word, idx) => (
          <span key={idx} className="inline-block overflow-hidden py-1">
            <span
              className="inline-block will-change-transform"
              style={{
                transform: show ? "translateY(0%)" : "translateY(110%)",
                transition: prefersReducedMotion
                  ? "none"
                  : `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 80}ms`,
              }}
            >
              {word}
            </span>
          </span>
        ))}
      </h2>

      {/* 3. Mouse icon + SCROLL TO EXPLORE (600ms delay, 2.4s pulse loop) */}
      <div
        className="mt-8 flex flex-col items-center gap-2 text-white/70"
        style={{
          opacity: show ? 1 : 0,
          transition: prefersReducedMotion
            ? "none"
            : "opacity 700ms cubic-bezier(0.16, 1, 0.3, 1) 600ms",
        }}
      >
        <div
          className={
            show && !prefersReducedMotion
              ? "flex flex-col items-center gap-2 animate-[pulse_2.4s_ease-in-out_infinite]"
              : "flex flex-col items-center gap-2"
          }
        >
          <svg
            width="14"
            height="22"
            viewBox="0 0 14 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
          >
            <rect x="0.5" y="0.5" width="13" height="21" rx="6.5" />
            <line x1="7" y1="5" x2="7" y2="9" />
          </svg>
          <span className="font-sans text-[9px] uppercase tracking-[0.2em]">
            {scrollPrompt}
          </span>
        </div>
      </div>
    </div>
  );
}
