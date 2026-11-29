"use client";

import React from "react";
import { useAppStore } from "@/store/useAppStore";

/**
 * Fixed hairline dash (24px wide, 1px thick) at bottom-right.
 * Opens the global AIMWEAR MenuOverlay. Uses mix-blend-difference
 * so it remains visible over both pure white panels and pure black chapters.
 */
export function ShowcaseMenuDash() {
  const isMenuOpen = useAppStore((state) => state.isMenuOpen);
  const toggleMenu = useAppStore((state) => state.toggleMenu);

  return (
    <button
      type="button"
      onClick={toggleMenu}
      aria-expanded={isMenuOpen}
      aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
      className="fixed bottom-6 right-6 z-[95] flex h-11 w-11 items-center justify-end mix-blend-difference focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
    >
      <span
        className={`block h-[1px] w-[24px] bg-white transition-transform duration-300 ${
          isMenuOpen ? "rotate-45 scale-x-75" : "hover:scale-x-125"
        }`}
      />
    </button>
  );
}
