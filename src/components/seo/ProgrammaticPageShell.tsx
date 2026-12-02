import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { AssembledPageContent } from "@/lib/seo/content-assembler";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { FaqSection } from "./FaqSection";
import { InternalLinkHub, type LinkGroup } from "./InternalLinkHub";

interface ProgrammaticPageShellProps {
  breadcrumbs: readonly BreadcrumbItem[];
  content: AssembledPageContent;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  imageSrc: string;
  imageAlt: string;
  linkGroups: readonly LinkGroup[];
  highlights?: readonly string[];
}

export function ProgrammaticPageShell({
  breadcrumbs,
  content,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt,
  linkGroups,
  highlights,
}: ProgrammaticPageShellProps) {
  return (
    <article className="w-full bg-white text-black pt-28 sm:pt-32 pb-20 px-[var(--page-padding)]">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs items={breadcrumbs} />

        {/* Hero Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14 border-b border-black/10">
          <div className="lg:col-span-7">
            <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-black/60 mb-3">
              {content.eyebrow}
            </span>
            <h1 className="font-display text-[clamp(1.65rem,3.6vw,3rem)] leading-[1.08] tracking-[0.03em] uppercase text-black mb-6">
              {content.h1}
            </h1>
            <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-black/85 mb-8 max-w-2xl">
              {content.intro}
            </p>

            {highlights && highlights.length > 0 && (
              <ul className="mb-8 space-y-2 border-l-2 border-black pl-4">
                {highlights.map((item) => (
                  <li key={item} className="font-sans text-xs sm:text-[13px] text-black/80">
                    {item}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={primaryCta.href}
                className="inline-flex h-12 items-center justify-center border border-black bg-black px-7 font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-black"
              >
                {primaryCta.label}
              </Link>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex h-12 items-center justify-center border border-black bg-white px-7 font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-black transition-colors hover:bg-black hover:text-white"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-black/10 bg-neutral-100">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Editorial & Factual Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-14">
          {content.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-base sm:text-lg uppercase tracking-[0.05em] text-black">
                {section.heading}
              </h2>
              <p className="font-sans text-xs sm:text-[14px] leading-relaxed text-black/80">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {/* Closing Statement */}
        <section className="border border-black/10 bg-neutral-50 p-6 sm:p-8">
          <h2 className="font-display text-sm sm:text-base uppercase tracking-[0.08em] text-black mb-3">
            AIMWEAR Kochi Studio Dispatch
          </h2>
          <p className="font-sans text-xs sm:text-[14px] leading-relaxed text-black/80 max-w-3xl">
            {content.closing}
          </p>
        </section>

        <FaqSection faqs={content.faqs} />
        <InternalLinkHub groups={linkGroups} />
      </div>
    </article>
  );
}
