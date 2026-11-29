"use client";

import React, { useState } from "react";
import type { GarmentHotspot } from "@/constants/discovers-showcase";

interface GarmentHotspotsProps {
  hotspots: readonly GarmentHotspot[];
  scrollProgress: number; // 0 to 1 across 90-frame rotation
}

/**
 * Renders 14px circular hotspot markers with center dots anchored to the garment.
 * Dynamically tracks garment angle as the 90-frame hero sequence scrubs.
 * Accessible via keyboard focus, hover on desktop, and tap on mobile.
 */
export function GarmentHotspots({ hotspots, scrollProgress }: GarmentHotspotsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {hotspots.map((spot) => {
        const currentX = spot.xPercent + spot.driftX * scrollProgress;
        const isActive = activeId === spot.id;

        return (
          <div
            key={spot.id}
            className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${currentX}%`,
              top: `${spot.yPercent}%`,
            }}
          >
            <button
              type="button"
              onMouseEnter={() => setActiveId(spot.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(spot.id)}
              onBlur={() => setActiveId(null)}
              onClick={() => setActiveId((prev) => (prev === spot.id ? null : spot.id))}
              aria-label={`${spot.label}: ${spot.detail}`}
              aria-expanded={isActive}
              className="group relative flex h-11 w-11 items-center justify-center focus:outline-none"
            >
              {/* True round SVG thin translucent white outer ring + tiny solid white center dot */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={`transition-transform duration-300 ${
                  isActive ? "scale-125" : "group-hover:scale-110"
                }`}
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10.5"
                  stroke={isActive ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.65)"}
                  strokeWidth="1"
                />
                <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
              </svg>
            </button>

            {/* Tiny floating label on hover / focus / tap */}
            {isActive && (
              <div
                role="tooltip"
                className="pointer-events-none absolute left-1/2 bottom-full mb-1 w-max max-w-[180px] -translate-x-1/2 bg-white px-2.5 py-1.5 text-left shadow-sm"
              >
                <span className="block font-sans text-[8px] uppercase tracking-[0.2em] text-[#8A8A8A]">
                  {spot.label}
                </span>
                <span className="mt-0.5 block font-sans text-[10px] font-light leading-snug text-black">
                  {spot.detail}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
