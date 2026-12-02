"use client";

import React, { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface DetailImageRevealProps {
  src: string;
  alt: string;
  label: string;
  caption?: string;
  revealed: boolean;
  className?: string;
}

/**
 * 3:4 detail image with clip-path inset(100% 0 0 0) -> inset(0) + inner scale(1.15 -> 1)
 * over 1000ms ease-out-expo. Caption fades in 200ms after. Desktop hover scales 1.04 in 400ms.
 */
export function DetailImageReveal({
  src,
  alt,
  label,
  caption,
  revealed,
  className = "",
}: DetailImageRevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [hasError, setHasError] = useState(false);

  const show = prefersReducedMotion || revealed;

  return (
    <div className={`flex flex-col items-start ${className}`}>
      <div
        style={{
          clipPath: show ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
          transition: prefersReducedMotion
            ? "none"
            : "clip-path 1000ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        className="group relative aspect-[3/4] w-full overflow-hidden border border-black/10 bg-neutral-200/80"
      >
        <div
          style={{
            transform: show ? "scale(1)" : "scale(1.15)",
            transition: prefersReducedMotion
              ? "none"
              : "transform 1000ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          className="h-full w-full will-change-transform"
        >
          <div className="h-full w-full transition-transform duration-400 ease-out md:group-hover:scale-[1.04]">
            {hasError ? (
              <div
                role="img"
                aria-label={alt}
                className="flex h-full w-full flex-col items-center justify-center px-2 text-center select-none"
              >
                <span className="font-sans text-[9px] uppercase tracking-[0.14em] text-neutral-600 break-all">
                  {label}
                </span>
                <span className="mt-1 font-sans text-[8px] tracking-widest text-neutral-500">
                  3:4
                </span>
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={src}
                alt={alt}
                loading="lazy"
                onError={() => setHasError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </div>

      {caption && (
        <span
          style={{
            opacity: show ? 1 : 0,
            transition: prefersReducedMotion
              ? "none"
              : "opacity 600ms cubic-bezier(0.16, 1, 0.3, 1) 200ms",
          }}
          className="mt-2 font-sans text-[9px] uppercase tracking-[0.18em] text-[#8A8A8A]"
        >
          {caption}
        </span>
      )}
    </div>
  );
}
