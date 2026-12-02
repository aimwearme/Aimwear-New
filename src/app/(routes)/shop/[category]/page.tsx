import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProgrammaticPageShell } from "@/components/seo/ProgrammaticPageShell";
import { CATEGORIES } from "@/data/seo/catalog";
import { buildProductCategoryJsonLd } from "@/lib/seo/jsonld";
import { buildSeoMetadata } from "@/lib/seo/metadata";
import { buildCategoryPageData } from "@/lib/seo/page-builders";

export const revalidate = 86400;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const data = await buildCategoryPageData(category);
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

export default async function ShopCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const catRecord = CATEGORIES.find((c) => c.slug === category.toLowerCase());
  const data = await buildCategoryPageData(category);
  if (!data || !catRecord) notFound();

  return (
    <>
      <JsonLd data={buildProductCategoryJsonLd(catRecord)} />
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
