import type { Metadata } from "next";

export const DOMAIN_URL = "https://aimwear.me";
export const DEFAULT_OG_IMAGE = "/CROWD%20IMG/HOME%20CROWD.jpg";

export function clampText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced).trim();
}

export function buildSeoTitle(base: string, suffix = " | AIMWEAR"): string {
  const cleanBase = base.replace(/\s+/g, " ").trim();
  if (cleanBase.length + suffix.length <= 60) {
    return `${cleanBase}${suffix}`;
  }
  const shortSuffix = " | AIMWEAR";
  const maxBase = 60 - shortSuffix.length;
  return `${clampText(cleanBase, maxBase)}${shortSuffix}`;
}

export interface BuildMetadataInput {
  path: string;
  title: string;
  description: string;
  keywords?: readonly string[];
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
  useAbsoluteTitle?: boolean;
}

export function buildSeoMetadata({
  path,
  title,
  description,
  keywords = [],
  image = DEFAULT_OG_IMAGE,
  noindex = false,
  type = "website",
  useAbsoluteTitle = true,
}: BuildMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${DOMAIN_URL}${normalizedPath}`;
  const finalTitle = clampText(title, 60);
  const finalDescription = clampText(description, 155);
  const imageUrl = image.startsWith("http") ? image : `${DOMAIN_URL}${image}`;

  return {
    title: useAbsoluteTitle ? { absolute: finalTitle } : finalTitle,
    description: finalDescription,
    keywords: keywords.length > 0 ? [...keywords] : undefined,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
      },
    },
    robots: {
      index: !noindex,
      follow: true,
      googleBot: {
        index: !noindex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      url: canonicalUrl,
      siteName: "AIMWEAR",
      locale: "en_IN",
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: finalTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description: finalDescription,
      images: [imageUrl],
    },
  };
}
