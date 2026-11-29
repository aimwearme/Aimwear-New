"use client";

import React, { useEffect, useRef, useState } from "react";
import type { EditorialChapter } from "@/constants/discovers-showcase";

interface EditorialChapterCardProps {
  chapter: EditorialChapter;
}

/**
 * Centered editorial chapter card used in Section 1 (I-V) and Section 3 (I-III).
 * Displays thin serif Roman numeral, blank 3:4 image holder with cropped zoom-in reveal
 * (clip-path inset + scale 1.14 -> 1.0 when entering view), tiny eyebrow,
 * condensed heading, and Manrope description.
 */
export function EditorialChapterCard({ chapter }: EditorialChapterCardProps) {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const el = imageWrapRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setIsRevealed(entry.isIntersecting);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="editorial-chapter flex flex-col items-center text-center">
      {/* Roman Numeral */}
      <span
        className="mb-3 font-serif text-[10px] font-normal tracking-[0.15em] text-[#8A8A8A]"
        aria-hidden="true"
      >
        {chapter.numeral}
      </span>

      {/* 3:4 Portrait Image with Cropped Zoom-In Reveal */}
      <div
        ref={imageWrapRef}
        style={{
          opacity: isRevealed ? 1 : 0.35,
          clipPath: isRevealed ? "inset(0% 0% 0% 0%)" : "inset(22% 16% 22% 16%)",
          transform: isRevealed ? "scale(1)" : "scale(1.22)",
          transition:
            "opacity 1.45s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, clip-path 1.45s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, transform 1.45s cubic-bezier(0.16, 1, 0.3, 1) 0.15s",
        }}
        className="chapter-image-wrap relative mb-5 w-[180px] sm:w-[210px] md:w-[240px] aspect-[3/4] overflow-hidden rounded-[2px] border border-black/[0.06] bg-[#F2F2F2] will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={chapter.imageSrc}
          alt={chapter.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Tiny Eyebrow (Manrope) */}
      <span className="mb-1.5 font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#8A8A8A]">
        {chapter.eyebrow}
      </span>

      {/* Condensed Uppercase Heading */}
      <h3 className="chapter-heading mb-2.5 font-display text-[clamp(1.15rem,1.9vw,1.65rem)] uppercase leading-tight tracking-[0.04em] text-black">
        {chapter.heading}
      </h3>

      {/* 3-line Grey Body Copy in Manrope */}
      <p className="max-w-[320px] font-sans text-[11px] sm:text-[12px] font-light leading-[1.6] text-[#8A8A8A]">
        {chapter.body}
      </p>
    </article>
  );
}
