"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { useHeaderScroll } from "@/hooks/use-header-scroll";
import { AimwearLogo } from "@/components/ui/aimwear-logo";

/**
 * Fixed global header bar with official AIMWEAR emblem branding and minimal menu toggle.
 * Seamlessly transitions from transparent (over dark hero) to solid white on scroll,
 * and maintains dark contrast on interior white pages.
 */
export function Header() {
  const pathname = usePathname();
  const isMenuOpen = useAppStore((state) => state.isMenuOpen);
  const toggleMenu = useAppStore((state) => state.toggleMenu);
  const { isScrolled } = useHeaderScroll();

  const isHome = pathname === "/";
  const isLightMode = !isHome || isScrolled || isMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 z-[var(--z-header)] flex h-[var(--header-height)] w-full items-center justify-between px-[var(--page-padding)] transition-colors duration-300 ease-[var(--ease-cinematic)] ${
        isMenuOpen
          ? "bg-transparent text-black"
          : isScrolled
          ? "bg-white text-black border-b border-black/5"
          : isHome
          ? "bg-transparent text-white"
          : "bg-white/70 backdrop-blur-sm text-black border-b border-black/5"
      }`}
    >
      {/* Left: Menu Hamburger / Close Button */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="group relative z-50 flex h-10 w-10 items-center justify-center p-2 focus:outline-none"
      >
        <div className="flex flex-col justify-center gap-[7px] w-[18px]">
          <span
            className={`block h-[1.5px] w-full transition-transform duration-300 ${
              isLightMode ? "bg-black" : "bg-white"
            } ${isMenuOpen ? "translate-y-[4.25px] rotate-45" : ""}`}
          />
          <span
            className={`block h-[1.5px] w-full transition-transform duration-300 ${
              isLightMode ? "bg-black" : "bg-white"
            } ${isMenuOpen ? "-translate-y-[4.25px] -rotate-45" : ""}`}
          />
        </div>
      </button>

      {/* Right: Brand Identity with Wordmark and Official Emblem */}
      <Link
        href="/"
        className="flex items-center gap-2.5 transition-opacity hover:opacity-75 focus:outline-none"
      >
        <span
          className={`font-display text-xs tracking-[0.22em] uppercase font-normal transition-colors duration-300 ${
            isLightMode ? "text-black" : "text-white"
          }`}
        >
          AIMWEAR
        </span>
        <AimwearLogo
          className={`w-5 h-5 transition-colors duration-300 ${
            isLightMode ? "text-black" : "text-white"
          }`}
        />
      </Link>
    </header>
  );
}
