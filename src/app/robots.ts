import type { MetadataRoute } from "next";
import { DOMAIN_URL } from "@/lib/seo/metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: [
      `${DOMAIN_URL}/sitemap/core.xml`,
      `${DOMAIN_URL}/sitemap/locations.xml`,
      `${DOMAIN_URL}/sitemap/catalog.xml`,
      `${DOMAIN_URL}/sitemap/guides.xml`,
    ],
    host: DOMAIN_URL,
  };
}
