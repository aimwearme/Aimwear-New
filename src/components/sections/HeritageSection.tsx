"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { HOME_CONTENT } from "@/content/home";
import { useHeritageReveal } from "@/hooks/use-heritage-reveal";

interface FloatingImageConfig {
  id: string;
  top: string;
  left?: string;
  right?: string;
  width: string;
  aspect: string;
  speed: number;
  src: string;
  alt: string;
}

const HERITAGE_IMAGES: readonly FloatingImageConfig[] = [
  { id: "img-1", top: "8%", left: "6%", width: "11vw", aspect: "aspect-[4/3]", speed: 0.85, src: "/CROWD IMG/IMG_CROWD (3).webp", alt: "Underground artists gathered at cypher session" },
  { id: "img-2", top: "5%", left: "42%", width: "20vw", aspect: "aspect-[16/10]", speed: 1.15, src: "/CROWD IMG/IMG_CROWD (5).jpg", alt: "Live hip hop stage performance and crowd" },
  { id: "img-3", top: "12%", right: "8%", width: "13vw", aspect: "aspect-[3/4]", speed: 0.9, src: "/CROWD IMG/IMG_CROWD (4).jpg", alt: "Backlit duo performing on microphones" },
  { id: "img-4", top: "45%", left: "4%", width: "14vw", aspect: "aspect-[16/9]", speed: 1.25, src: "/CROWD IMG/IMG_CROWD (2).webp", alt: "Outdoor night festival performance" },
  { id: "img-5", top: "42%", right: "6%", width: "10vw", aspect: "aspect-[4/3]", speed: 0.8, src: "/CROWD IMG/IMG_CROWD (1).webp", alt: "Intimate red-lit club performance" },
  { id: "img-6", top: "72%", left: "18%", width: "10vw", aspect: "aspect-[1/1]", speed: 1.1, src: "/CROWD IMG/IMG_CROWD (6).jpg", alt: "Artists performing on stage with blue smoke" },
  { id: "img-7", top: "68%", right: "12%", width: "15vw", aspect: "aspect-[16/9]", speed: 0.95, src: "/CROWD IMG/IMG_CROWD (5).jpg", alt: "Crowd celebrating underground music culture" },
];

/**
 * Heritage section featuring an editorial constellation of floating archival images
 * drifting at distinct parallax speeds around a clean centered narrative block.
 */
export function HeritageSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useHeritageReveal({ containerRef });

  return (
    <section
      ref={containerRef}
      className="relative min-h-[140vh] w-full overflow-hidden bg-white text-black py-32 px-[var(--page-padding)] flex items-center justify-center"
    >
      {/* Floating Constellation Images */}
      {HERITAGE_IMAGES.map((img) => (
        <div
          key={img.id}
          data-speed={img.speed}
          className={`heritage-float-item hidden md:block absolute overflow-hidden bg-neutral-100 border border-neutral-200 shadow-sm ${img.aspect}`}
          style={{
            top: img.top,
            left: img.left,
            right: img.right,
            width: img.width,
            minWidth: "120px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      {/* Centered Editorial Block */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-lg mx-auto py-16">
        <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-tight uppercase mb-6 whitespace-pre-line">
          {HOME_CONTENT.heritage.heading}
        </h2>
        <p className="text-xs md:text-[13px] leading-relaxed text-black/80 mb-8 max-w-md">
          {HOME_CONTENT.heritage.body}
        </p>
        <Link
          href="/our-story"
          className="inline-block border border-black bg-black px-10 py-4 text-[12px] font-semibold tracking-[0.15em] text-white uppercase transition-all duration-300 hover:bg-transparent hover:text-black"
        >
          {HOME_CONTENT.heritage.ctaText}
        </Link>
      </div>
    </section>
  );
}

