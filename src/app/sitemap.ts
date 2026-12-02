import type { MetadataRoute } from "next";
import {
  ARTISTS,
  B2B_LOCATIONS,
  CATEGORIES,
  EVENT_CITIES,
  GENRES,
  GUIDES,
} from "@/data/seo/catalog";
import {
  getAllDistrictParams,
  getAllStates,
  getAllTownParams,
} from "@/lib/seo/location-tree";
import { DOMAIN_URL } from "@/lib/seo/metadata";

export async function generateSitemaps() {
  return [
    { id: "core" },
    { id: "locations" },
    { id: "catalog" },
    { id: "guides" },
  ];
}

export default async function sitemap(props: {
  id: Promise<string>;
}): Promise<MetadataRoute.Sitemap> {
  const id = await props.id;
  const lastModified = new Date();

  if (id === "core") {
    const corePaths = [
      { path: "/", priority: 1.0, freq: "daily" as const },
      { path: "/discovers", priority: 0.95, freq: "weekly" as const },
      { path: "/aura-awards", priority: 0.9, freq: "weekly" as const },
      { path: "/shop", priority: 0.85, freq: "weekly" as const },
      { path: "/artists", priority: 0.85, freq: "weekly" as const },
      { path: "/events", priority: 0.85, freq: "weekly" as const },
      { path: "/our-story", priority: 0.8, freq: "monthly" as const },
      { path: "/news", priority: 0.8, freq: "weekly" as const },
      { path: "/community", priority: 0.75, freq: "weekly" as const },
      { path: "/art", priority: 0.75, freq: "monthly" as const },
      { path: "/steps", priority: 0.75, freq: "monthly" as const },
    ];
    return corePaths.map((item) => ({
      url: `${DOMAIN_URL}${item.path === "/" ? "" : item.path}`,
      lastModified,
      changeFrequency: item.freq,
      priority: item.priority,
    }));
  }

  if (id === "locations") {
    const stateUrls = getAllStates(1).map((s) => ({
      url: `${DOMAIN_URL}/hip-hop-merch-in/${s.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: s.slug === "kerala" ? 0.9 : 0.75,
    }));
    const districtUrls = getAllDistrictParams(1).map((d) => ({
      url: `${DOMAIN_URL}/hip-hop-merch-in/${d.state}/${d.district}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
    const townUrls = getAllTownParams(1).map((t) => ({
      url: `${DOMAIN_URL}/hip-hop-merch-in/${t.state}/${t.district}/${t.town}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
    return [...stateUrls, ...districtUrls, ...townUrls];
  }

  if (id === "catalog") {
    const categoryUrls = CATEGORIES.map((c) => ({
      url: `${DOMAIN_URL}/shop/${c.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));
    const artistUrls = ARTISTS.map((a) => ({
      url: `${DOMAIN_URL}/artist-merch/${a.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: a.slug === "mury" ? 0.95 : 0.8,
    }));
    const genreUrls = GENRES.map((g) => ({
      url: `${DOMAIN_URL}/merch-for/${g.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));
    const b2bUrls = B2B_LOCATIONS.map((b) => ({
      url: `${DOMAIN_URL}/custom-artist-merch/${b.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));
    const eventUrls = EVENT_CITIES.map((e) => ({
      url: `${DOMAIN_URL}/events/${e.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));
    return [...categoryUrls, ...artistUrls, ...genreUrls, ...b2bUrls, ...eventUrls];
  }

  if (id === "guides") {
    return GUIDES.map((g) => ({
      url: `${DOMAIN_URL}/guides/${g.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));
  }

  return [];
}
