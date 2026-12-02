"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { HOME_CONTENT } from "@/content/home";
import { useNewsReveal } from "@/hooks/use-news-reveal";

/**
 * 3-column news grid with hover scale image effects, category meta,
 * and editorial typography.
 */
export function NewsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useNewsReveal({ containerRef });

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white text-black py-28 px-[var(--page-padding)] border-t border-black/10"
    >
      <div className="mb-12 flex items-center justify-between">
        <h2 className="text-xs font-semibold tracking-wider uppercase text-black">
          {HOME_CONTENT.news.sectionTitle}
        </h2>
      </div>

      {/* 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {HOME_CONTENT.news.cards.map((card, idx) => (
          <article key={idx} className="news-card-item group flex flex-col space-y-3 cursor-pointer">
            {/* Card Image Container with Hover Scale */}
            <div className="relative w-full aspect-[4/3] bg-neutral-100 overflow-hidden border border-black/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.imageSrc}
                alt={card.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            {/* Date & Category Tag */}
            <div className="flex items-center gap-2 text-[10px] font-sans text-[var(--color-muted)] pt-1">
              <span>{card.date}</span>
              <span>·</span>
              <span className="uppercase tracking-widest">{card.category}</span>
            </div>

            {/* Headline */}
            <h3 className="text-sm md:text-base font-medium leading-snug tracking-tight text-black group-hover:opacity-70 transition-opacity">
              {card.headline}
            </h3>

            {/* Excerpt */}
            <p className="text-xs text-[var(--color-muted)] leading-relaxed line-clamp-2">
              {card.excerpt}
            </p>
          </article>
        ))}
      </div>

      {/* Centered CTA */}
      <div className="flex justify-center">
        <Link
          href="/news"
          className="inline-block border border-black bg-black px-10 py-4 text-[12px] font-semibold tracking-[0.15em] text-white uppercase transition-all duration-300 hover:bg-transparent hover:text-black"
        >
          {HOME_CONTENT.news.ctaText || "VIEW ALL UPDATES"}
        </Link>
      </div>
    </section>
  );
}

