import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammaticPageShell } from "@/components/seo/ProgrammaticPageShell";
import { getAllDistrictParams } from "@/lib/seo/location-tree";
import { buildSeoMetadata } from "@/lib/seo/metadata";
import { buildDistrictPageData } from "@/lib/seo/page-builders";

export const revalidate = 86400;

export function generateStaticParams() {
  return getAllDistrictParams(1);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; district: string }>;
}): Promise<Metadata> {
  const { state, district } = await params;
  const data = await buildDistrictPageData(state, district);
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

export default async function DistrictMerchPage({
  params,
}: {
  params: Promise<{ state: string; district: string }>;
}) {
  const { state, district } = await params;
  const data = await buildDistrictPageData(state, district);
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
