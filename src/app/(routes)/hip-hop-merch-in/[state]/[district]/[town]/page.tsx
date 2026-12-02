import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammaticPageShell } from "@/components/seo/ProgrammaticPageShell";
import { getAllTownParams } from "@/lib/seo/location-tree";
import { buildSeoMetadata } from "@/lib/seo/metadata";
import { buildTownPageData } from "@/lib/seo/page-builders";

export const revalidate = 86400;

export function generateStaticParams() {
  return getAllTownParams(1);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; district: string; town: string }>;
}): Promise<Metadata> {
  const { state, district, town } = await params;
  const data = await buildTownPageData(state, district, town);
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

export default async function TownMerchPage({
  params,
}: {
  params: Promise<{ state: string; district: string; town: string }>;
}) {
  const { state, district, town } = await params;
  const data = await buildTownPageData(state, district, town);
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
