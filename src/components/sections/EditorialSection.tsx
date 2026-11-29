"use client";

import React, { useRef } from "react";
import { HOME_CONTENT } from "@/content/home";
import { useEditorialReveal } from "@/hooks/use-editorial-reveal";
import { useParallax } from "@/hooks/use-parallax";

/**
 * Editorial "Making Of" section with asymmetric grid, generous whitespace,
 * staggered image placements, and individual parallax scrolling.
 */
export function EditorialSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const imgARef = useRef<HTMLDivElement>(null);
  const imgBRef = useRef<HTMLDivElement>(null);
  const imgCRef = useRef<HTMLDivElement>(null);

  useEditorialReveal({ containerRef });
  useParallax({ targetRef: imgARef, speed: 1.15, offset: 60 });
  useParallax({ targetRef: imgBRef, speed: 0.9, offset: 50 });
  useParallax({ targetRef: imgCRef, speed: 1.1, offset: 70 });

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white text-black py-28 md:py-40 px-[var(--page-padding)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Editorial Copy Block */}
        <div className="editorial-reveal md:col-span-4 md:col-start-2 flex flex-col space-y-4 pt-6">
          <h2 className="font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-tight uppercase whitespace-pre-line">
            {HOME_CONTENT.editorial.heading}
          </h2>
          <p className="text-xs md:text-[13px] leading-relaxed text-black/80 max-w-sm pt-2">
            {HOME_CONTENT.editorial.body}
          </p>
        </div>

        {/* Image A: Portrait, Upper Right */}
        <div
          ref={imgARef}
          className="editorial-reveal md:col-span-3 md:col-start-8 flex flex-col space-y-2 mt-8 md:mt-0"
        >
          <div className="relative w-full aspect-[3/4] bg-neutral-200 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HOME_CONTENT.editorial.images[0].src}
              alt={HOME_CONTENT.editorial.images[0].alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="text-[10px] text-[var(--color-muted)] leading-tight">
            {HOME_CONTENT.editorial.images[0].caption}
          </span>
        </div>
      </div>

      {/* Lower Staggered Visuals */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-24 md:pt-36">
        {/* Image B: Landscape, Lower Left */}
        <div
          ref={imgBRef}
          className="editorial-reveal md:col-span-4 md:col-start-2 flex flex-col space-y-2"
        >
          <div className="relative w-full aspect-[4/3] bg-neutral-200 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HOME_CONTENT.editorial.images[1].src}
              alt={HOME_CONTENT.editorial.images[1].alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="text-[10px] text-[var(--color-muted)] leading-tight">
            {HOME_CONTENT.editorial.images[1].caption}
          </span>
        </div>

        {/* Image C: Portrait, Lower Center-Right */}
        <div
          ref={imgCRef}
          className="editorial-reveal md:col-span-5 md:col-start-7 flex flex-col space-y-2 mt-12 md:mt-24"
        >
          <div className="relative w-full aspect-[4/5] bg-neutral-200 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HOME_CONTENT.editorial.images[2].src}
              alt={HOME_CONTENT.editorial.images[2].alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="text-[10px] text-[var(--color-muted)] leading-tight">
            {HOME_CONTENT.editorial.images[2].caption}
          </span>
        </div>
      </div>
    </section>
  );
}

