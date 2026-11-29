import React from "react";

export interface AimwearLogoProps {
  className?: string;
  variant?: "auto" | "black" | "white";
  alt?: string;
}

/**
 * Official AIMWEAR triquetra brand emblem.
 * Uses CSS mask with bg-current to naturally inherit text color (black, white, or themed)
 * at any scale with clean pixel boundaries.
 */
export function AimwearLogo({
  className = "w-6 h-6",
  variant = "auto",
  alt = "AIMWEAR Emblem",
}: AimwearLogoProps) {
  const colorClass =
    variant === "white"
      ? "bg-white"
      : variant === "black"
      ? "bg-black"
      : "bg-current";

  return (
    <span
      role="img"
      aria-label={alt}
      className={`inline-block aspect-square shrink-0 ${colorClass} ${className}`}
      style={{
        maskImage: "url('/images/aimwear-logo-white.png')",
        WebkitMaskImage: "url('/images/aimwear-logo-white.png')",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
