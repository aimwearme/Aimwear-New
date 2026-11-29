"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HOME_CONTENT } from "@/content/home";
import { AvatarGroup } from "@/components/ui/avatar-group";
import { InstagramIcon, YoutubeIcon, FacebookIcon, XIcon } from "@/components/ui/social-icons";
import { AimwearLogo } from "@/components/ui/aimwear-logo";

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

          {/* Social Platforms Row with AvatarGroup */}
          <div className="flex flex-col space-y-3 pt-6">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--color-muted)]">
              Ecosystem Handles
            </span>
            <div className="flex flex-wrap items-center gap-5">
              {HOME_CONTENT.footer.socialPlatforms.map((platform) => (
                <div key={platform.name} className="flex items-center gap-2">
                  <span
                    title={platform.name}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-black border border-neutral-200"
                  >
                    {platform.type === "instagram" && <InstagramIcon className="w-3.5 h-3.5" />}
                    {platform.type === "youtube" && <YoutubeIcon className="w-3.5 h-3.5" />}
                    {platform.type === "facebook" && <FacebookIcon className="w-3.5 h-3.5" />}
                    {platform.type === "x" && <XIcon className="w-3 h-3" />}
                  </span>
                  <AvatarGroup avatars={platform.accounts} size={28} overlap={8} />
                </div>
              ))}
            </div>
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
