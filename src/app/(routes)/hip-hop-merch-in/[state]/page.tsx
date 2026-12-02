import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammaticPageShell } from "@/components/seo/ProgrammaticPageShell";
import { getAllStates } from "@/lib/seo/location-tree";
import { buildSeoMetadata } from "@/lib/seo/metadata";
import { buildStatePageData } from "@/lib/seo/page-builders";

export const revalidate = 86400;

export function generateStaticParams() {
  return getAllStates(1).map((s) => ({ state: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const data = await buildStatePageData(state);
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

export default async function StateMerchPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const data = await buildStatePageData(state);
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
