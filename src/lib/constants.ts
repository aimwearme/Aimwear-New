/**
 * AIMWEAR Architecture & Navigation Constants
 */

export interface NavRoute {
  label: string;
  path: string;
  description?: string;
}

export const SITE_CONFIG = {
  name: "AIMWEAR",
  tagline: "Hip Hop Merch, Streetwear & Artist Apparel | Kochi, Kerala",
  description:
    "AIMWEAR is a Kochi, Kerala hip hop and all-genre artist merch & streetwear brand. Pre-order 480 GSM hoodies, sleeveless hoodies and graphic tees.",
  url: "https://aimwear.me",
  author: "AIMWEAR",
} as const;

export const ROUTES: readonly NavRoute[] = [
  { label: "Home", path: "/" },
  {
    label: "AURA Awards",
    path: "/aura-awards",
    description: "Honoring cultural pioneers and creative distinction",
  },
  {
    label: "Shop",
    path: "/shop",
    description: "Curated apparel drops and limited archival releases",
  },
  { label: "Discovers", path: "/discovers", description: "Emerging design talent and soundscapes" },
  {
    label: "Art",
    path: "/art",
    description: "Visual expressions, installations, and digital canvas",
  },
  { label: "Steps", path: "/steps", description: "Footwear culture and historical retrospectives" },
  {
    label: "Community",
    path: "/community",
    description: "Creator network, dialogues, and collective archives",
  },
] as const;

export const ANIMATION_CONFIG = {
  revealDuration: 0.8,
  revealStagger: 0.08,
  parallaxSpeeds: {
    slow: 0.85,
    normal: 1,
    fast: 1.15,
  },
  heroHold: 6,
  heroCrossfade: 1,
  menuDuration: 0.6,
  buttonHoverDuration: 0.3,
} as const;

export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1440,
} as const;

export const SCROLL_TRIGGER_DEFAULTS = {
  start: "top 80%",
  end: "bottom 20%",
} as const;
