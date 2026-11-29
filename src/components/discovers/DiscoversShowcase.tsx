"use client";

import React from "react";
import { HeroEditorialStage } from "@/components/discovers/HeroEditorialStage";
import { DiscoverChaptersStage } from "@/components/discovers/DiscoverChaptersStage";
import { FinaleRingSection } from "@/components/discovers/FinaleRingSection";

/**
 * AIMWEAR Discovers Immersive Scroll Showcase.
 * Section 0 & 1 (Hero + Side Details + Statement + HeroGarmentBlock) ->
 * Unified Black Chapters (THE AFTERNOON -> THE EVENING) -> Closing 25-Piece Ring CTA.
 */
export function DiscoversShowcase() {
  return (
    <div className="relative w-full overflow-x-clip bg-white">
      <HeroEditorialStage />
      <DiscoverChaptersStage />
      <FinaleRingSection />
    </div>
  );
}
