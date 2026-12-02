import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammaticPageShell } from "@/components/seo/ProgrammaticPageShell";
import { GENRES } from "@/data/seo/catalog";
import { buildSeoMetadata } from "@/lib/seo/metadata";
import { buildGenrePageData } from "@/lib/seo/page-builders";

export const revalidate = 86400;

export function generateStaticParams() {
  return GENRES.map((g) => ({ genre: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ genre: string }>;
}): Promise<Metadata> {
  const { genre } = await params;
  const data = await buildGenrePageData(genre);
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

export default async function GenreMerchPage({
  params,
}: {
  params: Promise<{ genre: string }>;
}) {
  const { genre } = await params;
  const data = await buildGenrePageData(genre);
  if (!data) notFound();

  return (
    <ProgrammaticPageShell
      breadcrumbs={data.breadcrumbs}
      content={data.content}
      primaryCta={data.primaryCta}
      secondaryCta={data.secondaryCta}
      imageSrc={data.imageSrc}
      imageAlt={data.imageAlt}
      linkGroups={data.linkGroups}
    />
  );
}
