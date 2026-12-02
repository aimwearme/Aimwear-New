import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammaticPageShell } from "@/components/seo/ProgrammaticPageShell";
import { B2B_LOCATIONS } from "@/data/seo/catalog";
import { buildSeoMetadata } from "@/lib/seo/metadata";
import { buildB2bPageData } from "@/lib/seo/page-builders";

export const revalidate = 86400;

export function generateStaticParams() {
  return B2B_LOCATIONS.map((l) => ({ location: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location } = await params;
  const data = await buildB2bPageData(location);
  if (!data) return {};
  return buildSeoMetadata({
    path: data.path,
    title: data.content.title,
    description: data.content.description,
    keywords: data.keywords,
    image: data.imageSrc,
    noindex: data.content.shouldNoindex,
  });
}

export default async function CustomArtistMerchPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  const data = await buildB2bPageData(location);
  if (!data) notFound();

  return (
    <ProgrammaticPageShell
      breadcrumbs={data.breadcrumbs}
      content={data.content}
      primaryCta={data.primaryCta}
      secondaryCta={data.secondaryCta}
      imageSrc={data.imageSrc}
      imageAlt={data.imageAlt}
      highlights={data.highlights}
      linkGroups={data.linkGroups}
    />
  );
}
