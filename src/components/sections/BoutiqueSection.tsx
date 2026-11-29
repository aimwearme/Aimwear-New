"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { HOME_CONTENT } from "@/content/home";
import { useBoutiqueReveal } from "@/hooks/use-boutique-reveal";

/**
 * Boutique showcase section featuring an archival collage backdrop,
 * floating product card with price tag, and asymmetric editorial narrative.
 */
export function BoutiqueSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useBoutiqueReveal({ containerRef });

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white text-black py-28 md:py-36 px-[var(--page-padding)] overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left Column: Workshop Backdrop Collage + Floating Product Card */}
        <div className="md:col-span-6 relative flex items-center justify-center min-h-[460px] md:min-h-[580px]">
          {/* Backdrop Angled Cards */}
          <div className="boutique-collage-item absolute -top-4 -left-2 w-4/5 aspect-[4/3] bg-neutral-100 border border-neutral-200 -rotate-3 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/CROWD IMG/IMG_CROWD (3).webp"
              alt="Artists gathered at underground session"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover opacity-85"
            />
          </div>
          <div className="boutique-collage-item absolute bottom-2 right-2 w-3/4 aspect-[4/3] bg-neutral-200/70 border border-neutral-200 rotate-2 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/CROWD IMG/IMG_CROWD (1).webp"
              alt="Artist performing under club lights"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover opacity-85"
            />
          </div>

          {/* Centered Floating Product Card */}
          <div className="boutique-product-card relative z-10 w-64 md:w-72 bg-white p-4 shadow-xl border border-black/5 flex flex-col items-center text-center">
            <div className="relative w-full aspect-[3/4] bg-neutral-100 overflow-hidden mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/CROWD IMG/IMG_CROWD (6).jpg"
                alt="Archival Artist Drop 01 worn on stage"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-xs font-medium tracking-tight mb-1">
              {HOME_CONTENT.boutique.product.name}
            </span>
            <span className="text-[11px] font-mono text-[var(--color-muted)]">
              {HOME_CONTENT.boutique.product.price}
            </span>
          </div>
        </div>

        {/* Right Column: Narrative Copy */}
        <div className="boutique-text-col md:col-span-5 md:col-start-8 flex flex-col space-y-4">
          <h2 className="font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-tight uppercase">
            {HOME_CONTENT.boutique.heading}
          </h2>
          <p className="text-xs md:text-[13px] leading-relaxed text-black/80 max-w-sm pt-2">
            {HOME_CONTENT.boutique.body}
          </p>
          <div className="pt-4">
            <Link
              href="/shop"
              className="inline-block border border-black bg-black px-10 py-4 text-[12px] font-semibold tracking-[0.15em] text-white uppercase transition-all duration-300 hover:bg-transparent hover:text-black"
            >
              {HOME_CONTENT.boutique.ctaText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

