"use client";

import React, { useRef } from "react";
import { HOME_CONTENT } from "@/content/home";
import { useMottoReveal } from "@/hooks/use-motto-reveal";
import { AimwearLogo } from "@/components/ui/aimwear-logo";

/**
 * Inset motto section with smooth scroll-linked clip-path expansion to full-bleed.
 * Displays monument condensed brand axiom on deep black background.
 */
export function MottoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useMottoReveal({ sectionRef, contentRef });

  return (
    <section className="relative w-full bg-white py-12 md:py-20 overflow-hidden">
      <div
        ref={sectionRef}
        className="relative w-full bg-black text-white py-32 md:py-48 px-[var(--page-padding)] transition-all ease-linear"
        style={{ clipPath: "inset(0 5vw)" }}
      >
        <div
          ref={contentRef}
          className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center"
        >
          <AimwearLogo className="w-10 h-10 mb-8 text-white" />

          <h2 className="flex flex-col items-center font-display text-[clamp(1.75rem,3.8vw,3.2rem)] leading-tight tracking-[0.02em] uppercase">
            {HOME_CONTENT.motto.heading.map((line, idx) => (
              <span key={idx} className="overflow-hidden block py-1">
                <span className="motto-line block">{line}</span>
              </span>
            ))}
          </h2>

          <p className="motto-subtitle mt-8 text-xs md:text-sm tracking-wide text-neutral-400 max-w-lg">
            {HOME_CONTENT.motto.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

