"use client";

import React, { useState } from "react";

interface AssetPlaceholderProps {
  src: string;
  alt: string;
  label: string;
  aspectRatio?: string;
  className?: string;
  priority?: boolean;
  dark?: boolean;
}

/**
 * Renders the production media asset when present; falls back cleanly to a
 * labelled architectural placeholder showing the exact filename and aspect ratio.
 */
export function AssetPlaceholder({
  src,
  alt,
  label,
  aspectRatio = "3:4",
  className = "",
  priority = false,
  dark = false,
}: AssetPlaceholderProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center border text-center px-3 select-none ${
          dark
            ? "bg-neutral-900 border-white/15 text-neutral-400"
            : "bg-neutral-200/80 border-black/10 text-neutral-500"
        } ${className}`}
      >
        <span className="font-sans text-[9px] tracking-[0.14em] uppercase break-all">
          {label}
        </span>
        <span className="mt-1 font-sans text-[8px] tracking-widest opacity-70">
          {aspectRatio}
        </span>
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
