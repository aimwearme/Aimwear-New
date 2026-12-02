import { sanityFetch } from "./client";

export interface SanitySeoOverride {
  path: string;
  title?: string;
  description?: string;
  h1?: string;
  intro?: string;
  noindex?: boolean;
}

export async function getSeoOverride(path: string): Promise<SanitySeoOverride | null> {
  return sanityFetch<SanitySeoOverride>(
    `*[_type == "seoPageOverride" && path == $path][0]{
      path, title, description, h1, intro, noindex
    }`,
    { path },
    ["seo", `seo:${path}`]
  );
}
