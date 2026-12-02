"use client";

import React from "react";
import { HOME_CONTENT, type SocialPlatform } from "@/content/home";
import { AvatarGroup } from "@/components/ui/avatar-group";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/ui/social-icons";

interface SocialPlatformsRowProps {
  compact?: boolean;
}

const PLATFORM_HOVER_STYLES: Record<SocialPlatform["type"], string> = {
  instagram:
    "hover:text-white hover:border-transparent hover:bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)]",
  x: "hover:bg-black hover:text-white hover:border-black",
  youtube: "hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]",
  facebook: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
};

function renderPlatformIcon(type: SocialPlatform["type"], compact: boolean) {
  const iconSize = compact ? "w-3.5 h-3.5" : "w-4 h-4";
  switch (type) {
    case "instagram":
      return <InstagramIcon className={iconSize} />;
    case "youtube":
      return <YoutubeIcon className={iconSize} />;
    case "facebook":
      return <FacebookIcon className={iconSize} />;
    case "x":
      return <XIcon className={compact ? "w-3 h-3" : "w-3.5 h-3.5"} />;
  }
}

/**
 * Evenly spaced social media platform row with brand-colored hover states
 * and visible clickable account handles on mobile (where hover is unavailable).
 */
export function SocialPlatformsRow({ compact = false }: SocialPlatformsRowProps) {
  const badgeSize = compact ? "h-8 w-8" : "h-9 w-9";
  const avatarSize = compact ? 26 : 30;

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
      {HOME_CONTENT.footer.socialPlatforms.map((platform) => {
        const primaryHref = platform.accounts[0]?.href;
        return (
          <div key={platform.name} className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              {primaryHref ? (
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${platform.name} (${platform.accounts[0]?.label ?? platform.name})`}
                  title={platform.name}
                  className={`flex ${badgeSize} shrink-0 items-center justify-center rounded-full bg-neutral-100 text-black border border-neutral-200 transition-all duration-300 hover:scale-105 ${PLATFORM_HOVER_STYLES[platform.type]}`}
                >
                  {renderPlatformIcon(platform.type, compact)}
                </a>
              ) : (
                <span
                  title={platform.name}
                  className={`flex ${badgeSize} shrink-0 items-center justify-center rounded-full bg-neutral-100 text-black border border-neutral-200 transition-all duration-300 hover:scale-105 ${PLATFORM_HOVER_STYLES[platform.type]}`}
                >
                  {renderPlatformIcon(platform.type, compact)}
                </span>
              )}

              {/* Desktop / hover-capable: compact overlapping avatar group with hover tooltips */}
              <div className="hidden md:flex items-center">
                <AvatarGroup
                  avatars={platform.accounts}
                  size={avatarSize}
                  overlap={compact ? 6 : 8}
                />
              </div>

              {/* Mobile label header */}
              <span className="md:hidden text-[11px] font-semibold uppercase tracking-[0.12em] text-black">
                {platform.name}
              </span>
            </div>

            {/* Mobile: show all account handles visibly so users can tap without hovering */}
            <div className="flex md:hidden flex-wrap gap-1.5 pl-11">
              {platform.accounts.map((account) => (
                <a
                  key={account.label}
                  href={account.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-black/15 bg-neutral-50 px-2.5 py-1 text-[11px] font-medium text-black/85 hover:border-black hover:text-black transition-colors"
                >
                  @{account.label}
                </a>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
