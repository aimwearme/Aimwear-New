"use client";

import React, { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { DISCOVERS_CONFIG } from "@/constants/discovers-showcase";
import { GarmentHotspots } from "@/components/discovers/GarmentHotspots";
import { EditorialChapterCard } from "@/components/discovers/EditorialChapterCard";

/**
 * Sections 0 & 1:
 * - Section 0: Pure white opening hero with 3 infinitely looping clothing videos
 *   (MURY_SHD, MURY_HD, MURY_TS). Centered garment is always 100% opacity.
 *   Side garments sit at low opacity and smoothly move to center on click.
 *   Below 1024px, arrow buttons appear to switch garments without clipping.
 * - Section 1: Scrolling smoothly zooms the selected garment, shifts it left,
 *   and slides in the white side detail panel with garment-specific chapters (I-V).
 *   The side panel seamlessly disappears before "MADE FOR THE STREET / TESTED ON THE STAGE".
 */
export function HeroEditorialStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroGroupRef = useRef<HTMLDivElement>(null);
  const zoomWrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const chaptersTrackRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  // Default to index 1 (MURY_HD) centered
  const [selectedIndex, setSelectedIndex] = useState(1);
  const [isDetailMode, setIsDetailMode] = useState(false);

  const garments = DISCOVERS_CONFIG.hero.garments;
  const activeGarment = garments[selectedIndex] ?? garments[1];

  const handlePrev = () => setSelectedIndex((prev) => (prev + 2) % 3);
  const handleNext = () => setSelectedIndex((prev) => (prev + 1) % 3);

  const getSlotOffset = (idx: number): -1 | 0 | 1 => {
    const diff = (idx - selectedIndex + 3) % 3;
    if (diff === 0) return 0;
    if (diff === 1) return 1;
    return -1;
  };

  useGSAP(
    () => {
      if (prefersReducedMotion || !stageRef.current) return;

      const mm = gsap.matchMedia();

      // Desktop (>= 768px): 1/3rd right-side white detail panel + smooth zoom
      mm.add("(min-width: 768px)", () => {
        gsap.set(panelRef.current, { xPercent: 100, yPercent: 0, opacity: 1 });

        const getTrackScrollY = () => {
          const track = chaptersTrackRef.current;
          const panel = panelRef.current;
          if (!track || !panel) return -1400;
          return -Math.max(0, track.scrollHeight - panel.clientHeight + 80);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "+=4000",
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setIsDetailMode(self.progress > 0.04);
            },
          },
        });

        // Shift selected garment to center of left 2/3rds (-16.5%) and gently zoom
        tl.to(
          heroGroupRef.current,
          { xPercent: -16.5, duration: 0.2, ease: "power2.inOut" },
          0.02
        ).to(
          zoomWrapRef.current,
          { scale: 1.22, duration: 0.68, ease: "none" },
          0.04
        );

        // Phase 2 (0.10 -> 0.80): 1/3rd side detail panel slides in from right and scrolls Chapters I-V
        tl.to(
          panelRef.current,
          { xPercent: 0, duration: 0.16, ease: "power2.out" },
          0.10
        ).to(
          chaptersTrackRef.current,
          { y: getTrackScrollY, duration: 0.62, ease: "none" },
          0.18
        );

        // Phase 3 (0.82 -> 1.0): Side panel & zoomed garment seamlessly disappear into pure white
        tl.to(
          panelRef.current,
          { xPercent: 100, opacity: 0, duration: 0.16, ease: "power2.in" },
          0.82
        ).to(
          heroGroupRef.current,
          { opacity: 0, duration: 0.16, ease: "power2.in" },
          0.84
        );
      });

      // Mobile (< 768px): Bottom sheet (60% height) + smooth zoom
      mm.add("(max-width: 767px)", () => {
        gsap.set(panelRef.current, { xPercent: 0, yPercent: 100, opacity: 1 });

        const getMobileTrackScrollY = () => {
          const track = chaptersTrackRef.current;
          const panel = panelRef.current;
          if (!track || !panel) return -1200;
          return -Math.max(0, track.scrollHeight - panel.clientHeight * 0.6 + 60);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "+=2800",
            pin: true,
            scrub: 0.55,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setIsDetailMode(self.progress > 0.04);
            },
          },
        });

        tl.to(heroGroupRef.current, { yPercent: -18, duration: 0.2 }, 0.04)
          .to(zoomWrapRef.current, { scale: 1.18, duration: 0.6, ease: "none" }, 0.05)
          .to(
            panelRef.current,
            { yPercent: 40, duration: 0.16, ease: "power2.out" },
            0.12
          )
          .to(
            chaptersTrackRef.current,
            { y: getMobileTrackScrollY, duration: 0.58, ease: "none" },
            0.22
          )
          .to(panelRef.current, { yPercent: 100, opacity: 0, duration: 0.16 }, 0.82)
          .to(heroGroupRef.current, { opacity: 0, duration: 0.16 }, 0.84);
      });

      // Statement block line-mask reveal
      if (statementRef.current) {
        gsap.fromTo(
          statementRef.current.querySelectorAll(".statement-line"),
          { yPercent: 100 },
          {
            yPercent: 0,
            duration: 0.8,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section className="relative w-full bg-white text-black">
      {/* Dedicated wrapper isolates GSAP pin-spacer from React siblings */}
      <div className="relative w-full">
        <div
          ref={stageRef}
          className="relative h-[100dvh] w-full overflow-hidden bg-white"
        >
          {/* Zoomable 3-Garment Hero Stage */}
          <div
            ref={heroGroupRef}
            className="relative flex h-full w-full items-center justify-center will-change-transform"
          >
            <div
              ref={zoomWrapRef}
              className="relative flex h-full w-full items-center justify-center will-change-transform"
            >
              {garments.map((item, idx) => {
                const slot = getSlotOffset(idx);
                const isSelected = slot === 0;

                const slotPositionClass = isSelected
                  ? "translate-x-0 scale-100 opacity-100 z-20 flex"
                  : slot === -1
                  ? `-translate-x-[25vw] scale-[0.6] z-10 cursor-pointer hidden md:flex ${
                      isDetailMode
                        ? "opacity-0 pointer-events-none"
                        : "opacity-35 hover:opacity-65 pointer-events-auto"
                    }`
                  : `translate-x-[25vw] scale-[0.6] z-10 cursor-pointer hidden md:flex ${
                      isDetailMode
                        ? "opacity-0 pointer-events-none"
                        : "opacity-35 hover:opacity-65 pointer-events-auto"
                    }`;

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (!isSelected && !isDetailMode) {
                        setSelectedIndex(idx);
                      }
                    }}
                    role={isSelected ? undefined : "button"}
                    tabIndex={isSelected || isDetailMode ? -1 : 0}
                    aria-label={isSelected ? undefined : `Select ${item.name}`}
                    onKeyDown={(e) => {
                      if (!isSelected && !isDetailMode && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        setSelectedIndex(idx);
                      }
                    }}
                    className={`absolute flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${slotPositionClass}`}
                  >
                    <div className="relative flex h-[66vh] w-auto max-w-[84vw] items-center justify-center md:h-[72vh] md:max-w-[36vw]">
                      <video
                        src={item.videoSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        style={{
                          maskImage:
                            "radial-gradient(ellipse 98% 98% at center, black 94%, transparent 100%)",
                          WebkitMaskImage:
                            "radial-gradient(ellipse 98% 98% at center, black 94%, transparent 100%)",
                        }}
                        className="pointer-events-none h-full w-auto max-w-full object-contain mix-blend-screen brightness-[1.02] contrast-[1.02]"
                      />

                      {/* Hotspots anchored to active center garment */}
                      {isSelected && (
                        <GarmentHotspots
                          hotspots={item.hotspots}
                          scrollProgress={0}
                        />
                      )}
                    </div>

                    {/* Monument Extended garment title placed below video */}
                    <span className="mt-4 font-display text-[clamp(0.85rem,1.35vw,1.1rem)] font-normal uppercase tracking-[0.08em] text-black select-none">
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Narrow/Mobile Arrow Controls (<md) for switching garments */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous garment"
            className={`absolute left-3 top-1/2 z-25 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-black/70 transition-opacity duration-300 hover:text-black focus:outline-none md:hidden ${
              isDetailMode ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next garment"
            className={`absolute right-3 top-1/2 z-25 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-black/70 transition-opacity duration-300 hover:text-black focus:outline-none md:hidden ${
              isDetailMode ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Side Detail Panel (1/3rd width on desktop, bottom 60% sheet on mobile; positioned by GSAP) */}
          <div
            ref={panelRef}
            className="
              absolute top-0 right-0 z-30 h-full w-full bg-white
              md:w-[33.333vw] md:border-l md:border-black/[0.06]
              max-md:border-t max-md:border-black/[0.06]
              will-change-transform
            "
          >
            <div className="h-full w-full overflow-hidden">
              <div
                ref={chaptersTrackRef}
                className="flex flex-col items-center gap-20 px-6 pt-24 pb-32 will-change-transform"
              >
                {/* Selected garment name badge */}
                <span className="font-sans text-[9px] uppercase tracking-[0.24em] text-[#8A8A8A]">
                  {activeGarment.name}
                </span>

                {activeGarment.chapters.map((chapter) => (
                  <EditorialChapterCard
                    key={`${activeGarment.id}-${chapter.numeral}`}
                    chapter={chapter}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statement Block: MADE FOR THE STREET / TESTED ON THE STAGE */}
      <div className="w-full bg-white px-4 sm:px-8 pt-16 pb-28">
        <div
          ref={statementRef}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] uppercase leading-[1.02] tracking-[0.04em] text-black">
            {DISCOVERS_CONFIG.section1.statementLines.map((line) => (
              <span key={line} className="block overflow-hidden py-0.5">
                <span className="statement-line block">{line}</span>
              </span>
            ))}
          </h2>

          <p className="mt-6 max-w-[340px] font-sans text-[11px] sm:text-[12px] font-light leading-[1.6] text-[#8A8A8A] line-clamp-3">
            {DISCOVERS_CONFIG.section1.statementBody}
          </p>
        </div>
      </div>
    </section>
  );
}
