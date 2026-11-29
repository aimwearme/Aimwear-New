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
  tagline: "Hip Hop Fashion and Culture Ecosystem",
  description:
    "A premium, cinematic, scroll-driven digital ecosystem for hip hop fashion, art, and culture.",
  url: "https://aimwear.vercel.app",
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
