"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { HOME_CONTENT } from "@/content/home";
import { useHeroReveal } from "@/hooks/use-hero-reveal";
import { useHeroScroll } from "@/hooks/use-hero-scroll";
import { FishyButton } from "@/components/ui/fishy-button";
import { AimwearLogo } from "@/components/ui/aimwear-logo";

/**
 * 100vh full-bleed cinematic hero section with video placeholder crossfade,
 * dark legibility scrim, and split-line masked title reveal.
 */
export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useHeroReveal({ containerRef });
  useHeroScroll({ contentRef });

  return (
    <section
      ref={containerRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-neutral-950"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/CROWD IMG/HOME CROWD.jpg"
          alt="Crowd at live underground music performance"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover scale-105"
        />
        {/* Dark overlay for contrast and text legibility */}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Centered Overlay Content with generous breathable margins */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center px-8 sm:px-14 md:px-24 lg:px-32 max-w-5xl mx-auto text-center text-white"
      >
        {/* Eyebrow with Brand Emblem */}
        <div className="hero-eyebrow flex items-center justify-center gap-2 mb-6 text-white/90">
          <AimwearLogo className="w-3.5 h-3.5 text-white" />
          <span className="uppercase-label">{HOME_CONTENT.hero.eyebrow}</span>
        </div>

        {/* H1: Headline with masked slide-up */}
        <h1 className="flex flex-col items-center mb-10 font-display text-[clamp(1.35rem,2.8vw,2.4rem)] leading-[1.18] tracking-[0.03em] uppercase">
          {HOME_CONTENT.hero.heading.map((line, idx) => (
            <span key={idx} className="overflow-hidden block py-0.5">
              <span className="hero-heading-line block">{line}</span>
            </span>
          ))}
        </h1>

        {/* Wavy Fishy CTA Button */}
        <div className="hero-cta overflow-hidden pt-2 flex justify-center">
          <Link href="/discovers" className="inline-block">
            <FishyButton
              type="button"
              className="button--white"
              borderRadius="0px"
              width="285px"
              height="56px"
              fontSize="12px"
              letterSpacing="2.2px"
              fontFamily="var(--font-family-primary)"
            >
              {HOME_CONTENT.hero.ctaText}
            </FishyButton>
          </Link>
        </div>
      </div>
    </section>
  );
}

