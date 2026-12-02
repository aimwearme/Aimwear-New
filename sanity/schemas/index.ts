import { artistSchema } from "./artist";
import { categorySchema } from "./category";
import { faqItemSchema } from "./faqItem";
import { genreSchema } from "./genre";
import { guideSchema } from "./guide";
import { introVariantSchema } from "./introVariant";
import { locationSchema } from "./location";
import { seoPageOverrideSchema } from "./seoPageOverride";

export const schemaTypes = [
  locationSchema,
  seoPageOverrideSchema,
  categorySchema,
  artistSchema,
  genreSchema,
  faqItemSchema,
  introVariantSchema,
  guideSchema,
];
