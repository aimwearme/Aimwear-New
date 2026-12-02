import type { FaqEntry } from "@/data/seo/variants";
import { DOMAIN_URL } from "./metadata";

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AIMWEAR",
    url: DOMAIN_URL,
    logo: `${DOMAIN_URL}/images/aimwear-logo-black.png`,
    email: "hello@aimwear.me",
    telephone: "+91-81294-27239",
    address: {
      "@type": "PostalAddress",
      streetAddress: "AIMWEAR HQ",
      addressLocality: "Kochi",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    sameAs: [
      "https://instagram.com/aimwear_me",
      "https://instagram.com/aimart",
      "https://instagram.com/aimwear_hub",
      "https://instagram.com/aimwear_podcast",
      "https://x.com/aimwear",
      "https://youtube.com/@aimwear",
    ],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AIMWEAR",
    url: DOMAIN_URL,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: "AIMWEAR",
      url: DOMAIN_URL,
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "AIMWEAR HQ",
    url: DOMAIN_URL,
    image: `${DOMAIN_URL}/CROWD%20IMG/HOME%20CROWD.jpg`,
    telephone: "+91 81294 27239",
    email: "hello@aimwear.me",
    address: {
      "@type": "PostalAddress",
      streetAddress: "AIMWEAR HQ",
      addressLocality: "Kochi",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    areaServed: "IN",
  };
}

export function buildBreadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${DOMAIN_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: readonly FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildAuraEventJsonLd(city = "Kochi", state = "Kerala") {
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: "AURA 2027 — AIMWEAR Underground Rap Awards",
    startDate: "2027-01-01",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: `${city}, ${state}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: city,
        addressRegion: state,
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "AIMWEAR",
      url: DOMAIN_URL,
    },
    description:
      "AURA 2027 (AIMWEAR Underground Rap Awards) in Kochi celebrating Malayalam and Indian underground hip hop artists, producers, and street culture.",
  };
}

export function buildArtistJsonLd(artist: {
  name: string;
  slug: string;
  genre: string;
  bio: string;
  imageSrc: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: artist.name,
    genre: artist.genre,
    description: artist.bio,
    url: `${DOMAIN_URL}/artist-merch/${artist.slug}`,
    image: artist.imageSrc.startsWith("http") ? artist.imageSrc : `${DOMAIN_URL}${artist.imageSrc}`,
  };
}

export function buildProductCategoryJsonLd(category: {
  name: string;
  slug: string;
  shortDesc: string;
  imageSrc: string;
  featuredPieceName?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: category.featuredPieceName || `AIMWEAR ${category.name}`,
    description: category.shortDesc,
    image: category.imageSrc.startsWith("http")
      ? category.imageSrc
      : `${DOMAIN_URL}${category.imageSrc}`,
    brand: {
      "@type": "Brand",
      name: "AIMWEAR",
    },
    url: `${DOMAIN_URL}/shop/${category.slug}`,
  };
}

export function buildArticleJsonLd(guide: {
  title: string;
  slug: string;
  metaDescription: string;
  imageSrc: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    image: guide.imageSrc.startsWith("http") ? guide.imageSrc : `${DOMAIN_URL}${guide.imageSrc}`,
    url: `${DOMAIN_URL}/guides/${guide.slug}`,
    author: {
      "@type": "Organization",
      name: "AIMWEAR",
      url: DOMAIN_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "AIMWEAR",
      logo: {
        "@type": "ImageObject",
        url: `${DOMAIN_URL}/images/aimwear-logo-black.png`,
      },
    },
  };
}
