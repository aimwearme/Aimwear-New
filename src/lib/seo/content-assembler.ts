import {
  CLOSING_BLOCKS,
  CRAFT_BLOCKS,
  FAQ_SETS,
  INTRO_VARIANTS,
  pickByHash,
  type FaqEntry,
} from "@/data/seo/variants";
import type { SanitySeoOverride } from "@/lib/sanity/queries";

export const MIN_INDEXABLE_WORDS = 350;

export interface AssembledSection {
  heading: string;
  body: string;
}

export interface AssembledPageContent {
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  sections: AssembledSection[];
  closing: string;
  faqs: readonly FaqEntry[];
  wordCount: number;
  shouldNoindex: boolean;
}

export function countWords(text: string): number {
  const clean = text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (!clean) return 0;
  return clean.split(" ").length;
}

export function computeContentWordCount(parts: {
  h1: string;
  intro: string;
  sections: readonly AssembledSection[];
  closing: string;
  faqs: readonly FaqEntry[];
}): number {
  const combined = [
    parts.h1,
    parts.intro,
    ...parts.sections.flatMap((s) => [s.heading, s.body]),
    parts.closing,
    ...parts.faqs.flatMap((f) => [f.question, f.answer]),
  ].join(" ");
  return countWords(combined);
}

export function assembleProgrammaticPage(input: {
  slugKey: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  primaryKeyword: string;
  place: string;
  parentPlace: string;
  localContext: string;
  extraSections: readonly AssembledSection[];
  customFaqs?: readonly FaqEntry[];
  override?: SanitySeoOverride | null;
}): AssembledPageContent {
  const introFn = pickByHash(INTRO_VARIANTS, input.slugKey, 1);
  const craftFn = pickByHash(CRAFT_BLOCKS, input.slugKey, 2);
  const closingFn = pickByHash(CLOSING_BLOCKS, input.slugKey, 3);
  const faqFn = pickByHash(FAQ_SETS, input.slugKey, 4);

  const h1 = input.override?.h1?.trim() || input.h1;
  const intro =
    input.override?.intro?.trim() ||
    introFn({
      primaryKeyword: input.primaryKeyword,
      place: input.place,
      parentPlace: input.parentPlace,
      context: input.localContext,
    });

  const sections: AssembledSection[] = [
    ...input.extraSections,
    {
      heading: `Fabric & Print Standards for ${input.place}`,
      body: craftFn(input.place),
    },
  ];

  const closing = closingFn({
    place: input.place,
    primaryKeyword: input.primaryKeyword,
  });

  const faqs =
    input.customFaqs && input.customFaqs.length >= 4
      ? input.customFaqs
      : faqFn({
          place: input.place,
          parentPlace: input.parentPlace,
          primaryKeyword: input.primaryKeyword,
        });

  const wordCount = computeContentWordCount({
    h1,
    intro,
    sections,
    closing,
    faqs,
  });

  const shouldNoindex =
    Boolean(input.override?.noindex) || wordCount < MIN_INDEXABLE_WORDS;

  return {
    title: input.override?.title?.trim() || input.title,
    description: input.override?.description?.trim() || input.description,
    h1,
    eyebrow: input.eyebrow,
    intro,
    sections,
    closing,
    faqs,
    wordCount,
    shouldNoindex,
  };
}
