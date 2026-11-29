"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useAppStore } from "@/store/useAppStore";
import { useLenis } from "@/hooks/useLenis";
import { useMenuReveal } from "@/hooks/use-menu-reveal";
import { HOME_CONTENT } from "@/content/home";
import { AvatarGroup } from "@/components/ui/avatar-group";
import { InstagramIcon, YoutubeIcon, FacebookIcon, XIcon } from "@/components/ui/social-icons";
import { AimwearLogo } from "@/components/ui/aimwear-logo";

/**
 * Fullscreen sliding menu overlay with editorial typography,
 * large image feature, real Kerala contact info and social avatar groups.
 */
export function MenuOverlay() {
  const isMenuOpen = useAppStore((state) => state.isMenuOpen);
  const setMenuOpen = useAppStore((state) => state.setMenuOpen);
  const lenis = useLenis();
  const containerRef = useRef<HTMLDivElement>(null);
  const { contact } = HOME_CONTENT.menu;

  useMenuReveal({ containerRef, isOpen: isMenuOpen });

  // Freeze smooth scroll when menu is active
  useEffect(() => {
    if (isMenuOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [isMenuOpen, lenis]);

  // Handle ESC key to dismiss
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen, setMenuOpen]);

  return (
    <div
      ref={containerRef}
      aria-hidden={!isMenuOpen}
      className={`fixed inset-0 z-[var(--z-menu)] flex flex-col justify-between bg-white text-black transition-transform duration-500 ease-[var(--ease-cinematic)] ${
        isMenuOpen ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Top Body: Two Columns */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 px-[var(--page-padding)] pt-24 pb-8 flex-1 overflow-y-auto">
        {/* Left Column: Navigation Links */}
        <nav
          className="md:col-span-6 flex flex-col justify-center space-y-3 sm:space-y-4"
          aria-label="Full overlay navigation"
        >
          {/* Menu Branding with Emblem */}
          <div className="menu-reveal-item flex items-center gap-3 pb-4">
            <AimwearLogo className="w-6 h-6 text-black" />
            <span className="font-display text-sm tracking-[0.22em] uppercase font-normal text-black">
              AIMWEAR
            </span>
          </div>

          {HOME_CONTENT.menu.links.map((link) => {
            const isComingSoon = [
              "/aura-awards",
              "/shop",
              "/art",
              "/steps",
              "/community",
            ].includes(link.path);
            const isLiveDrop = link.path === "/discovers";

            return (
              <div key={link.path} className="menu-reveal-item overflow-hidden">
                <Link
                  href={link.path}
                  onClick={() => setMenuOpen(false)}
                  className="group inline-flex flex-wrap items-center gap-3.5"
                >
                  <span
                    className={`font-sans text-[clamp(1.5rem,3.2vw,2.5rem)] font-light tracking-[-0.045em] transition-opacity duration-200 ${
                      isComingSoon
                        ? "opacity-45 group-hover:opacity-75"
                        : "group-hover:opacity-60"
                    }`}
                  >
                    {link.label}
                  </span>
                  {isComingSoon && (
                    <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-black/75">
                      COMING SOON
                    </span>
                  )}
                  {isLiveDrop && (
                    <span className="inline-flex items-center gap-2 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-red-600 animate-[pulse_2.4s_ease-in-out_infinite]">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-red-600"
                      />
                      MURY DROP DESIGNS LIVE
                    </span>
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right Column: Featured Visual Box */}
        <div className="hidden md:flex md:col-span-6 items-center justify-center p-6">
          <div className="menu-reveal-item relative w-full max-w-md aspect-[3/4] overflow-hidden bg-neutral-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/CROWD IMG/IMG_CROWD (4).jpg"
              alt="Artists performing on stage through spotlight and smoke"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Bottom Info & Social Row */}
      <div className="border-t border-black/10 px-[var(--page-padding)] py-6 text-xs text-[var(--color-muted)]">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-start">
          <div>
            <span className="block font-medium text-black">Client Care</span>
            <span className="block mt-1">{contact.clientCareEmail}</span>
          </div>
          <div>
            <span className="block font-medium text-black">Press Contacts</span>
            <span className="block mt-1">{contact.pressEmail}</span>
          </div>
          <div>
            <span className="block font-medium text-black">AIMWEAR HQ</span>
            <span className="block mt-1">{contact.hqLocation}</span>
          </div>
          <div>
            <span className="block font-medium text-black">Telephone</span>
            <span className="block mt-1">{contact.telephone}</span>
          </div>
          <div className="col-span-2 md:col-span-1 text-right">
            <span>{contact.legalLine}</span>
          </div>
        </div>

        {/* Social Platforms Row */}
        <div className="mt-4 pt-3 border-t border-black/5 flex flex-wrap items-center gap-4">
          <span className="text-[10px] font-mono tracking-widest uppercase text-black">
            Follow Us:
          </span>
          <div className="flex flex-wrap items-center gap-4">
            {HOME_CONTENT.footer.socialPlatforms.map((platform) => (
              <div key={platform.name} className="flex items-center gap-1.5">
                <span
                  title={platform.name}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-black border border-neutral-200"
                >
                  {platform.type === "instagram" && <InstagramIcon className="w-3 h-3" />}
                  {platform.type === "youtube" && <YoutubeIcon className="w-3 h-3" />}
                  {platform.type === "facebook" && <FacebookIcon className="w-3 h-3" />}
                  {platform.type === "x" && <XIcon className="w-2.5 h-2.5" />}
                </span>
                <AvatarGroup avatars={platform.accounts} size={24} overlap={6} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
