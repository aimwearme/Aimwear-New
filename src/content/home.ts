import { ROUTES } from "@/lib/constants";

export interface HeroContent {
  eyebrow: string;
  heading: readonly string[];
  ctaText: string;
}

export interface EditorialImage {
  src: string;
  alt: string;
  caption: string;
  label?: string;
}

export interface EditorialContent {
  eyebrow: string;
  heading: string;
  body: string;
  images: readonly [EditorialImage, EditorialImage, EditorialImage];
}

export interface MottoContent {
  heading: readonly string[];
  subtitle: string;
}

export interface HeritageContent {
  eyebrow: string;
  heading: string;
  body: string;
  ctaText: string;
}

export interface BoutiqueProduct {
  name: string;
  price: string;
}

export interface BoutiqueContent {
  eyebrow: string;
  heading: string;
  body: string;
  ctaText: string;
  product: BoutiqueProduct;
}

export interface NewsCard {
  date: string;
  category: string;
  headline: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
}

export interface NewsContent {
  sectionTitle: string;
  cards: readonly [NewsCard, NewsCard, NewsCard];
  ctaText: string;
}

export interface NewsletterContent {
  heading: string;
  body: string;
  placeholder: string;
  submitText: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ContactInfo {
  clientCareEmail: string;
  pressEmail: string;
  hqLocation: string;
  telephone: string;
  legalLine: string;
  subscribePrompt: string;
}

export interface SocialPlatformAccount {
  src: string;
  label: string;
  href: string;
}

export interface SocialPlatform {
  name: string;
  type: "instagram" | "x" | "youtube" | "facebook";
  accounts: SocialPlatformAccount[];
}

export interface FooterContent {
  navLinks: readonly NavLink[];
  secondaryLinks: readonly NavLink[];
  socialLinks: readonly SocialLink[];
  socialPlatforms: readonly SocialPlatform[];
  contact: ContactInfo;
}

export interface MenuContent {
  links: typeof ROUTES;
  contact: ContactInfo;
}

export interface HomeContent {
  hero: HeroContent;
  editorial: EditorialContent;
  motto: MottoContent;
  heritage: HeritageContent;
  boutique: BoutiqueContent;
  news: NewsContent;
  newsletter: NewsletterContent;
  footer: FooterContent;
  menu: MenuContent;
}

export const CONTACT_INFO: ContactInfo = {
  clientCareEmail: "hello@aimwear.me",
  pressEmail: "admin@aimwear.me",
  hqLocation: "Kochi, Kerala, India",
  telephone: "+91 81294 27239",
  legalLine: "© 2026 AIMWEAR. All rights reserved.",
  subscribePrompt: "Subscribe for artist and drop updates",
};

export const HOME_CONTENT: HomeContent = {
  hero: {
    eyebrow: "AIMWEAR",
    heading: ["BUILT FOR ARTISTS", "MADE TO", "MOVE MUSIC FORWARD."],
    ctaText: "DISCOVER COLLECTION",
  },
  editorial: {
    eyebrow: "ART WITH DESIGN",
    heading: "MADE WITH\nTHE ARTIST",
    body: "Every AIMWEAR piece starts with an artist. We design with rappers, DJs, singers and bands, from underground stages to festival crowds, so what you wear carries the sound it was made for.",
    images: [
      {
        src: "/CROWD IMG/IMG_CROWD (6).jpg",
        alt: "Artist performing on stage in custom AIMWEAR-inspired hoodie and denim",
        label: "ARTIST VISUAL 01",
        caption: "Designed with the artist, worn on stage.",
      },
      {
        src: "/CROWD IMG/IMG_CROWD (2).webp",
        alt: "Live outdoor stage performance with artists under festival spotlights",
        label: "STAGE RETROSPECTIVE",
        caption: "From underground jam sessions to stadium tours.",
      },
      {
        src: "/CROWD IMG/IMG_CROWD (4).jpg",
        alt: "Two artists performing on stage through dramatic spotlight and smoke",
        label: "SOUND CARRIED WEAR",
        caption: "Sonic identity woven into every fabric detail.",
      },
    ],
  },
  motto: {
    heading: ["EVERY GENRE  EVERY VOICE", "EVERY STAGE  ONE LABEL", "AIMWEAR"],
    subtitle:
      "Hip hop, indie, electronic, classical, film music and beyond. AIMWEAR dresses the artists bringing the sounds of Kerala to the world.",
  },
  heritage: {
    eyebrow: "ORIGIN & ARCHIVE",
    heading: "BORN IN KERALA\nMADE FOR THE\nWORLD STAGE",
    body: "AIMWEAR began as a way to give Kerala's artists a look as strong as their music. Every release, event and collaboration is kept in our archive, so the story stays with the people who made it.",
    ctaText: "EXPLORE OUR STORY",
  },
  boutique: {
    eyebrow: "SHOP & DROPS",
    heading: "LIMITED EDITION DROPS",
    body: "Each drop is made with an artist with customized apparel design and released for a limited time. Pre-order early to secure your piece.",
    ctaText: "SHOP THE DROP",
    product: {
      name: "ARCHIVAL ARTIST DROP 01",
      price: "LIMITED TIME PRE-ORDER",
    },
  },
  news: {
    sectionTitle: "UPDATES",
    cards: [
      {
        date: "24.11.2026",
        category: "ARTISTS",
        headline: "Meet the artists joining AIMWEAR",
        excerpt:
          "Introducing the musicians, DJs and bands who will wear and shape the next collection.",
        imageSrc: "/UPDATES/UPDDATES_2.webp",
        imageAlt: "Meet the artists joining AIMWEAR",
      },
      {
        date: "18.11.2026",
        category: "EVENTS",
        headline: "AURA 2027 is coming to Kochi",
        excerpt:
          "Announcements, artists and details for the AIMWEAR Underground Rap Awards 2027.",
        imageSrc: "/UPDATES/UPDDATES_1.webp",
        imageAlt: "AURA 2027 is coming to Kochi",
      },
      {
        date: "05.11.2026",
        category: "DROPS",
        headline: "Pre-orders open for the next drop",
        excerpt:
          "Reserve limited pieces designed with our artists before they go live.",
        imageSrc: "/CROWD IMG/IMG_CROWD (2).webp",
        imageAlt: "Artists performing in statement streetwear under stage spotlights",
      },
    ],
    ctaText: "VIEW ALL UPDATES",
  },
  newsletter: {
    heading: "JOIN AIMWEAR",
    body: "Subscribe for artist announcements, event tickets, early access to drops and AURA updates.",
    placeholder: "ENTER YOUR EMAIL",
    submitText: "SUBSCRIBE",
  },
  footer: {
    navLinks: ROUTES.map((route) => ({
      label: route.label,
      href: route.path,
    })),
    secondaryLinks: [
      { label: "Artists Profile", href: "/artists" },
      { label: "Events", href: "/events" },
      { label: "Our Story", href: "/our-story" },
      { label: "News", href: "/news" },
    ],
    socialLinks: [
      { label: "aimwear_me", href: "https://instagram.com/aimwear_me" },
      { label: "aimart", href: "https://instagram.com/aimart" },
      { label: "aimwear_hub", href: "https://instagram.com/aimwear_hub" },
      { label: "aimwear_podcast", href: "https://instagram.com/aimwear_podcast" },
      { label: "X", href: "https://x.com/aimwear" },
      { label: "YouTube", href: "https://youtube.com/@aimwear" },
    ],
    socialPlatforms: [
      {
        name: "Instagram",
        type: "instagram",
        accounts: [
          {
            label: "aimwear_me",
            href: "https://instagram.com/aimwear_me",
            src: "/images/aimwear-logo-black.png",
          },
          {
            label: "aimart",
            href: "https://instagram.com/aimart",
            src: "/images/aimwear-logo-black.png",
          },
          {
            label: "aimwear_hub",
            href: "https://instagram.com/aimwear_hub",
            src: "/images/aimwear-logo-black.png",
          },
          {
            label: "aimwear_podcast",
            href: "https://instagram.com/aimwear_podcast",
            src: "/images/aimwear-logo-black.png",
          },
        ],
      },
      {
        name: "X",
        type: "x",
        accounts: [
          {
            label: "aimwear",
            href: "https://x.com/aimwear",
            src: "/images/aimwear-logo-black.png",
          },
        ],
      },
      {
        name: "YouTube",
        type: "youtube",
        accounts: [
          {
            label: "aimwear",
            href: "https://youtube.com/@aimwear",
            src: "/images/aimwear-logo-black.png",
          },
        ],
      },
      {
        name: "Facebook",
        type: "facebook",
        accounts: [
          {
            label: "aimwear",
            href: "https://facebook.com/aimwear",
            src: "/images/aimwear-logo-black.png",
          },
        ],
      },
    ],
    contact: CONTACT_INFO,
  },
  menu: {
    links: ROUTES,
    contact: CONTACT_INFO,
  },
};
