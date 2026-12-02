import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProgrammaticPageShell } from "@/components/seo/ProgrammaticPageShell";
import { ARTISTS } from "@/data/seo/catalog";
import { buildArtistJsonLd } from "@/lib/seo/jsonld";
import { buildSeoMetadata } from "@/lib/seo/metadata";
import { buildArtistPageData } from "@/lib/seo/page-builders";

export const revalidate = 86400;

export function generateStaticParams() {
  return ARTISTS.map((a) => ({ artist: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ artist: string }>;
}): Promise<Metadata> {
  const { artist } = await params;
  const data = await buildArtistPageData(artist);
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

export default async function ArtistMerchPage({
  params,
}: {
  params: Promise<{ artist: string }>;
}) {
  const { artist } = await params;
  const artistRecord = ARTISTS.find((a) => a.slug === artist.toLowerCase());
  const data = await buildArtistPageData(artist);
  if (!data || !artistRecord) notFound();

  return (
    <>
      <JsonLd data={buildArtistJsonLd(artistRecord)} />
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
    </>
  );
}
