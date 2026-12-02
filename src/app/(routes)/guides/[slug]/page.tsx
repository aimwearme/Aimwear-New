import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProgrammaticPageShell } from "@/components/seo/ProgrammaticPageShell";
import { GUIDES } from "@/data/seo/catalog";
import { buildArticleJsonLd } from "@/lib/seo/jsonld";
import { buildSeoMetadata } from "@/lib/seo/metadata";
import { buildGuidePageData } from "@/lib/seo/page-builders";

export const revalidate = 86400;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await buildGuidePageData(slug);
  if (!data) return {};
  return buildSeoMetadata({
    path: data.path,
    title: data.content.title,
    description: data.content.description,
    keywords: data.keywords,
    image: data.imageSrc,
    noindex: data.content.shouldNoindex,
    type: "article",
  });
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guideRecord = GUIDES.find((g) => g.slug === slug.toLowerCase());
  const data = await buildGuidePageData(slug);
  if (!data || !guideRecord) notFound();

  return (
    <>
      <JsonLd data={buildArticleJsonLd(guideRecord)} />
      <ProgrammaticPageShell
        breadcrumbs={data.breadcrumbs}
        content={data.content}
        primaryCta={data.primaryCta}
        secondaryCta={data.secondaryCta}
        imageSrc={data.imageSrc}
        imageAlt={data.imageAlt}
        linkGroups={data.linkGroups}
      />
    </>
  );
}
