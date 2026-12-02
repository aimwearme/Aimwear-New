import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProgrammaticPageShell } from "@/components/seo/ProgrammaticPageShell";
import { EVENT_CITIES } from "@/data/seo/catalog";
import { buildAuraEventJsonLd } from "@/lib/seo/jsonld";
import { buildSeoMetadata } from "@/lib/seo/metadata";
import { buildEventCityPageData } from "@/lib/seo/page-builders";

export const revalidate = 86400;

export function generateStaticParams() {
  return EVENT_CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const data = await buildEventCityPageData(city);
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

export default async function EventCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const ev = EVENT_CITIES.find((c) => c.slug === city.toLowerCase());
  const data = await buildEventCityPageData(city);
  if (!data || !ev) notFound();

  return (
    <>
      <JsonLd data={buildAuraEventJsonLd(ev.city, ev.state)} />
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
