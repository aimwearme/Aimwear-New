"use client";

import React from "react";
import Link from "next/link";
import { ARTIST_DOME_IMAGES, SHOP_URL } from "@/constants/discoverContent";
import { AimwearLogo } from "@/components/ui/aimwear-logo";
import DomeGallery from "@/components/ui/DomeGallery";

/**
 * Closing Artists Section with Monument Extended "THE ARTISTS" heading,
 * description, interactive 3D DomeGallery, and SHOP THE DROP CTA.
 */
export function FinaleRingSection() {
  return (
    <section
      id="closing-ring"
      className="relative flex w-full flex-col items-center bg-black pt-24 pb-20 text-white overflow-hidden"
    >
      {/* Header Stack */}
      <div className="relative z-10 flex max-w-xl flex-col items-center px-6 text-center">
        <AimwearLogo className="mb-5 h-7 w-7 text-white" variant="white" />

        <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-normal uppercase leading-none tracking-[0.04em] text-white">
          THE ARTISTS
        </h2>

        <p className="mt-4 max-w-md font-sans text-[12px] sm:text-[13px] font-light leading-[1.6] text-white/70">
          Every artist in the ring wears what we make. Find yours.
        </p>

        <Link
          href={SHOP_URL}
          className="mt-7 inline-flex h-[44px] min-w-[205px] px-8 items-center justify-center border border-white bg-white font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-black transition-colors duration-250 hover:bg-black hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          SHOP THE DROP
        </Link>
      </div>

      {/* Interactive 3D Dome Gallery */}
      <div className="mt-16 h-[75vh] w-full md:h-[85vh]">
        <DomeGallery
          images={ARTIST_DOME_IMAGES}
          fit={0.9}
          minRadius={800}
          maxVerticalRotationDeg={10}
          segments={30}
          dragDampening={3}
          overlayBlurColor="#000000"
          imageBorderRadius="14px"
          openedImageBorderRadius="16px"
          openedImageWidth="min(82vw, 360px)"
          openedImageHeight="calc(min(82vw, 360px) * 4 / 3)"
          grayscale={false}
          ctaText="EXPLORE ARTIST"
          ctaHref="/artists"
        />
      </div>
    </section>
  );
}
