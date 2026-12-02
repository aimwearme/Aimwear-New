const SANITY_PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const SANITY_DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const SANITY_API_VERSION = "2025-01-01";
const SANITY_READ_TOKEN = process.env.SANITY_API_READ_TOKEN;

export function isSanityConfigured(): boolean {
  return Boolean(SANITY_PROJECT_ID);
}

/**
 * Lightweight zero-dependency Sanity GROQ fetcher with Next.js ISR tags.
 * Returns null gracefully when Sanity env vars are not configured.
 */
export async function sanityFetch<T>(
  query: string,
  params: Record<string, string | number | boolean> = {},
  tags: string[] = ["seo"]
): Promise<T | null> {
  if (!SANITY_PROJECT_ID) return null;

  const url = new URL(
    `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}`
  );
  url.searchParams.set("query", query);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(`$${k}`, JSON.stringify(v));
  }

  try {
    const res = await fetch(url.toString(), {
      headers: SANITY_READ_TOKEN
        ? { Authorization: `Bearer ${SANITY_READ_TOKEN}` }
        : undefined,
      next: { revalidate: 86400, tags },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: T };
    return data.result ?? null;
  } catch {
    return null;
  }
}
