import type { MetadataRoute } from "next";
import { ROUTES, SITE_CONFIG } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();

  return ROUTES.map((route) => ({
    url: `${SITE_CONFIG.url}${route.path === "/" ? "" : route.path}`,
    lastModified: currentDate,
    changeFrequency: route.path === "/" ? "daily" : "weekly",
    priority: route.path === "/" ? 1.0 : 0.8,
  }));
}

