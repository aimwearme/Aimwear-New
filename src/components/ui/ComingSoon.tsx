"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FishyButton } from "@/components/ui/fishy-button";
import { COMING_SOON_CONFIGS, ComingSoonPageConfig } from "@/constants/coming-soon-content";
import { AimwearLogo } from "@/components/ui/aimwear-logo";

interface ComingSoonProps {
  pageKey?: keyof typeof COMING_SOON_CONFIGS;
  customConfig?: Partial<ComingSoonPageConfig>;
}

/**
 * Editorial Coming Soon layout inspired by minimalist Austrian gallery aesthetics (ze-le.at).
 * Features an address block, centered 2-photo collage with superimposed Monument Extended typography,
 * and a tactile "Explore Home Page" button with fluid hover interaction.
 */
export function ComingSoon({ pageKey = "default", customConfig }: ComingSoonProps) {
  const baseConfig = COMING_SOON_CONFIGS[pageKey] || COMING_SOON_CONFIGS.default;
  const config: ComingSoonPageConfig = {
    brandTitle: customConfig?.brandTitle ?? baseConfig.brandTitle,
    location: customConfig?.location ?? baseConfig.location,
    category: customConfig?.category ?? baseConfig.category,
    images: customConfig?.images ?? baseConfig.images,
  };

  const [imageA, imageB] = config.images;

  return (
    <section className="relative flex min-h-[95vh] w-full flex-col items-center justify-center bg-white px-4 sm:px-6 py-28 text-black">
      {/* Centered Composition Wrapper */}
      <div className="flex flex-col items-center">
        {/* Meta Header Block (Left-aligned above the photo collage) */}
        <div className="w-[270px] sm:w-[330px] md:w-[380px] mb-3 text-left">
          <div className="flex items-center gap-2 mb-1">
            <AimwearLogo className="w-4 h-4 text-black" />
            <span className="block text-[11px] sm:text-[12px] font-semibold tracking-wider uppercase text-black">
              {config.brandTitle}
            </span>
          </div>
          <span className="block text-[10px] sm:text-[11px] text-[var(--color-muted)] font-normal tracking-tight">
            {config.location}
          </span>
          <span className="block text-[10px] sm:text-[11px] text-[var(--color-muted)] font-normal tracking-tight">
            {config.category}
          </span>
        </div>

        {/* Photo Collage (2 images side-by-side with sharp square corners) */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 w-[270px] sm:w-[330px] md:w-[380px]">
          <div className="relative aspect-[3/4] w-1/2 overflow-hidden bg-neutral-100">
            <Image
              src={imageA.src}
              alt={imageA.alt}
              fill
              sizes="(max-width: 768px) 150px, 190px"
              className="object-cover filter grayscale contrast-105 transition-all duration-700 hover:grayscale-0"
            />
          </div>
          <div className="relative aspect-[3/4] w-1/2 overflow-hidden bg-neutral-100">
            <Image
              src={imageB.src}
              alt={imageB.alt}
              fill
              sizes="(max-width: 768px) 150px, 190px"
              className="object-cover filter grayscale contrast-105 transition-all duration-700 hover:grayscale-0"
            />
          </div>
        </div>

        {/* Minimal Monument Extended Regular Headline placed under the images */}
        <h1 className="mt-5 sm:mt-6 text-center font-display font-normal uppercase tracking-[0.08em] text-[clamp(1.15rem,2.8vw,1.85rem)] text-black select-none">
          COMING SOON
        </h1>

        {/* Action Button: Explore Home Page */}
        <div className="mt-7 sm:mt-9 flex justify-center">
          <Link href="/" className="inline-block">
            <FishyButton
              type="button"
              className="button--dark-grey"
              borderRadius="0px"
              width="240px"
              height="50px"
              fontSize="10px"
              letterSpacing="2.5px"
            >
              EXPLORE HOME PAGE
            </FishyButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
