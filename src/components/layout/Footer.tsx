"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HOME_CONTENT } from "@/content/home";
import { AimwearLogo } from "@/components/ui/aimwear-logo";
import { SocialPlatformsRow } from "@/components/ui/social-platforms-row";
import { CATEGORIES, GUIDES } from "@/data/seo/catalog";
import { getAllStates } from "@/lib/seo/location-tree";

/**
 * Global footer matching the updated Aimwear specifications.
 * Pure semantic markup, clean 12-column alignment, and interactive avatar groups for social media.
 */
export function Footer() {
  const pathname = usePathname();
  const { contact } = HOME_CONTENT.footer;

  if (pathname === "/discovers") return null;

  return (
    <footer className="w-full bg-white text-black border-t border-black/10 px-[var(--page-padding)] pt-20 pb-12">
      {/* Upper Footer Block */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
        {/* Brand Mark with Official Emblem */}
        <div className="md:col-span-3 flex items-center gap-3">
          <AimwearLogo className="w-7 h-7 text-black" />
          <span className="font-display text-2xl tracking-widest uppercase">AIMWEAR</span>
        </div>

        {/* Main Nav Links Column */}
        <div className="md:col-span-4 flex flex-col space-y-2">
          {HOME_CONTENT.footer.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[clamp(1.1rem,1.4vw,1.35rem)] font-light tracking-tight hover:opacity-60 transition-opacity"
            >
              {link.label}
            </Link>
          ))}

          {/* Social Platforms Row with Even Spacing, Hover Colors & Mobile Handles */}
          <div className="flex flex-col space-y-3 pt-6">
            <span className="text-[10px] uppercase font-sans tracking-widest text-[var(--color-muted)]">
              Ecosystem Handles
            </span>
            <SocialPlatformsRow />
          </div>
        </div>

        {/* Secondary Links & Subscriptions */}
        <div className="md:col-span-5 flex flex-col space-y-2 text-sm text-[var(--color-muted)]">
          {HOME_CONTENT.footer.secondaryLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-black transition-colors">
              {link.label}
            </Link>
          ))}
          <div className="pt-4 text-xs">
            <span>{contact.subscribePrompt}</span>
          </div>
        </div>
      </div>

      {/* Explore SEO Hub (Top Categories, Guides & Indian States) */}
      <div className="border-t border-black/10 pt-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-[11px]">
          <div className="md:col-span-3">
            <span className="block font-semibold uppercase tracking-[0.14em] text-black mb-2">
              Explore Streetwear
            </span>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[var(--color-muted)]">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/shop/${c.slug}`} className="hover:text-black transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/artist-merch/mury" className="hover:text-black transition-colors">
                  MURY Merch
                </Link>
              </li>
              <li>
                <Link href="/custom-artist-merch/kochi" className="hover:text-black transition-colors">
                  Custom Artist Merch
                </Link>
              </li>
              <li>
                <Link href={GUIDES[0] ? `/guides/${GUIDES[0].slug}` : "/guides/hip-hop-fashion-in-kerala"} className="hover:text-black transition-colors">
                  Kerala Hip Hop Guide
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-9">
            <span className="block font-semibold uppercase tracking-[0.14em] text-black mb-2">
              Hip Hop Merch Across India
            </span>
            <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[var(--color-muted)]">
              {getAllStates(1).map((state) => (
                <li key={state.slug}>
                  <Link
                    href={`/hip-hop-merch-in/${state.slug}`}
                    className="hover:text-black transition-colors"
                  >
                    {state.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Legal Bar Micro Row */}
      <div className="border-t border-black/10 pt-8 text-[10px] text-[var(--color-muted)]">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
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
          <div className="col-span-2 md:col-span-1 text-left md:text-right">
            <span>{contact.legalLine}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
