"use client";

import React, { useEffect, useRef, useState } from "react";
import { DISCOVER_CONTENT } from "@/constants/discoverContent";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { DetailImageReveal } from "@/components/discovers/DetailImageReveal";

interface EveningBlocksPanelProps {
  trackRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Section 5.5: EVENING numbered blocks panel (I - IV).
 * Line-by-line masked slide-up reveal (80ms stagger) and active-block emphasis
 * via one IntersectionObserver (closest block to vertical center at opacity 1, others 0.35).
 */
export function EveningBlocksPanel({ trackRef }: EveningBlocksPanelProps) {
  const panelContainerRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [activeNumeral, setActiveNumeral] = useState<string>("I");

  useEffect(() => {
    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const num = entry.target.getAttribute("data-numeral");
          if (!num) return;

          ratios.set(num, entry.intersectionRatio);
          if (entry.isIntersecting) {
            setRevealedMap((prev) => (prev[num] ? prev : { ...prev, [num]: true }));
          }
        });

        // Highlight block with highest intersection ratio (closest to center of panel)
        let bestNum = "I";
        let bestRatio = -1;
        ratios.forEach((ratio, num) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestNum = num;
          }
        });
        if (bestRatio > 0) {
          setActiveNumeral(bestNum);
        }
      },
      {
        threshold: [0.15, 0.35, 0.6, 0.85],
      }
    );

    blockRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={panelContainerRef} className="h-full w-full overflow-hidden">
      <div
        ref={trackRef}
        className="flex flex-col items-center gap-24 px-6 py-16 pb-32 will-change-transform"
      >
        {DISCOVER_CONTENT.evening.blocks.map((block, idx) => {
          const isRevealed = prefersReducedMotion || Boolean(revealedMap[block.numeral]);
          const isActive = prefersReducedMotion || activeNumeral === block.numeral;
          const useClipReveal = block.numeral === "III" || block.numeral === "IV";

          const lineStyle = (staggerIdx: number): React.CSSProperties => ({
            transform: isRevealed ? "translateY(0%)" : "translateY(110%)",
            opacity: isRevealed ? 1 : 0,
            transition: prefersReducedMotion
              ? "none"
              : `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${staggerIdx * 80}ms, opacity 900ms cubic-bezier(0.16, 1, 0.3, 1) ${staggerIdx * 80}ms`,
          });

          return (
            <article
              key={block.numeral}
              ref={(el) => {
                blockRefs.current[idx] = el;
              }}
              data-numeral={block.numeral}
              style={{
                opacity: isActive ? 1 : 0.35,
                transition: prefersReducedMotion ? "none" : "opacity 400ms ease",
              }}
              className="flex w-full max-w-[300px] flex-col items-center text-center"
            >
              {/* 1. Numeral */}
              <div className="overflow-hidden mb-3">
                <span
                  style={lineStyle(0)}
                  className="block font-serif text-[10px] tracking-[0.15em] text-[#8A8A8A]"
                >
                  {block.numeral}
                </span>
              </div>

              {/* 2. 3:4 Image */}
              <div className="mb-5 w-[180px] sm:w-[220px]">
                {useClipReveal ? (
                  <DetailImageReveal
                    src={block.imageSrc}
                    alt={block.heading}
                    label={block.imageLabel}
                    revealed={isRevealed}
                  />
                ) : (
                  <div className="overflow-hidden">
                    <div style={lineStyle(1)}>
                      <DetailImageReveal
                        src={block.imageSrc}
                        alt={block.heading}
                        label={block.imageLabel}
                        revealed={true}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Small Label */}
              <div className="overflow-hidden mb-1.5">
                <span
                  style={lineStyle(2)}
                  className="block font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#8A8A8A]"
                >
                  {block.label}
                </span>
              </div>

              {/* 4. Wide Heading */}
              <div className="overflow-hidden mb-2.5">
                <h3
                  style={lineStyle(3)}
                  className="block font-display text-[clamp(1.1rem,1.7vw,1.5rem)] uppercase leading-tight tracking-[0.04em] text-black"
                >
                  {block.heading}
                </h3>
              </div>

              {/* 5. 2-Line Grey Description */}
              <div className="overflow-hidden">
                <p
                  style={lineStyle(4)}
                  className="block max-w-[290px] font-sans text-[11px] sm:text-[12px] font-light leading-[1.6] text-[#8A8A8A]"
                >
                  {block.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
