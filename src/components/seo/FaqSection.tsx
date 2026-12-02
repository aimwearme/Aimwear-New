import React from "react";
import type { FaqEntry } from "@/data/seo/variants";
import { buildFaqJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "./JsonLd";

export function FaqSection({
  faqs,
  heading = "Frequently Asked Questions",
}: {
  faqs: readonly FaqEntry[];
  heading?: string;
}) {
  if (faqs.length === 0) return null;

  return (
    <section className="border-t border-black/10 pt-12 mt-14">
      <JsonLd data={buildFaqJsonLd(faqs)} />
      <h2 className="font-display text-lg sm:text-xl uppercase tracking-[0.06em] text-black mb-8">
        {heading}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {faqs.map((faq) => (
          <div key={faq.question} className="border border-black/10 p-6 bg-white">
            <h3 className="font-sans text-sm font-semibold text-black mb-2 leading-snug">
              {faq.question}
            </h3>
            <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-black/75">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
