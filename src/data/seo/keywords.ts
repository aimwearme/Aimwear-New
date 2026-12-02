export type IntentGroup =
  | "shop-buy"
  | "artist-brand"
  | "genre-culture"
  | "b2b-custom"
  | "event-aura";

export type SeoPageType =
  | "home"
  | "location-state"
  | "location-district"
  | "location-town"
  | "category"
  | "artist"
  | "genre"
  | "b2b"
  | "event"
  | "guide";

export interface TemplateKeywordSpec {
  pageType: SeoPageType;
  intent: IntentGroup;
  primaryPattern: string;
  secondaryKeywords: readonly string[];
  longTailPatterns: readonly string[];
}

export const CORE_KEYWORDS = [
  "hip hop merch",
  "hip hop clothing",
  "streetwear",
  "artist merch",
  "band merch",
  "rapper merch",
  "custom artist apparel",
  "limited edition drops",
  "pre-order streetwear",
  "Malayalam hip hop merch",
  "underground hip hop Kerala",
  "oversized hoodie",
  "sleeveless hoodie",
  "graphic tee",
  "official artist merchandise",
] as const;

export const KEYWORD_MODIFIERS = [
  "buy",
  "online",
  "India",
  "Kerala",
  "Kochi",
  "custom",
  "limited edition",
  "pre-order",
  "official",
  "new drop",
  "near me",
  "price",
] as const;

export const INTENT_GROUPS: Record<
  IntentGroup,
  { label: string; description: string; targetRoutes: readonly string[] }
> = {
  "shop-buy": {
    label: "Shop & Buy Intent",
    description: "Commercial category and geo-targeted merch/streetwear landing pages.",
    targetRoutes: ["/shop/[category]", "/hip-hop-merch-in/[state]"],
  },
  "artist-brand": {
    label: "Artist & Brand Intent",
    description: "Official artist collaboration drops and brand storytelling pages.",
    targetRoutes: ["/artist-merch/[artist]", "/discovers", "/our-story"],
  },
  "genre-culture": {
    label: "Genre & Culture Intent",
    description: "All-genre music merch and Kerala underground culture pages.",
    targetRoutes: ["/merch-for/[genre]", "/guides/[slug]"],
  },
  "b2b-custom": {
    label: "B2B Custom Merch Intent",
    description: "Custom apparel design and small-batch drop production for musicians and bands.",
    targetRoutes: ["/custom-artist-merch/[location]"],
  },
  "event-aura": {
    label: "Event & AURA Intent",
    description: "AURA 2027 Kochi and AIMWEAR live showcase event pages.",
    targetRoutes: ["/aura-awards", "/events/[city]"],
  },
};

export const TEMPLATE_KEYWORD_MAP: Record<SeoPageType, TemplateKeywordSpec> = {
  home: {
    pageType: "home",
    intent: "artist-brand",
    primaryPattern: "hip hop merch & streetwear India",
    secondaryKeywords: [
      "artist merch Kochi",
      "Malayalam hip hop merch",
      "limited edition streetwear drops",
      "custom artist apparel Kerala",
    ],
    longTailPatterns: [
      "buy official artist merchandise online India",
      "underground hip hop streetwear brand Kochi Kerala",
      "pre-order oversized hoodie artist drop",
    ],
  },
  "location-state": {
    pageType: "location-state",
    intent: "shop-buy",
    primaryPattern: "hip hop merch in {State}",
    secondaryKeywords: [
      "streetwear {State}",
      "artist merch {State}",
      "oversized hoodie {State}",
      "pre-order streetwear India",
    ],
    longTailPatterns: [
      "buy hip hop clothing online in {State}",
      "official rapper merch delivered to {State}",
      "limited edition artist drop {State}",
    ],
  },
  "location-district": {
    pageType: "location-district",
    intent: "shop-buy",
    primaryPattern: "hip hop merch in {District}",
    secondaryKeywords: [
      "streetwear {District} {State}",
      "oversized hoodie {District}",
      "artist merch {District}",
      "underground hip hop {State}",
    ],
    longTailPatterns: [
      "buy streetwear and hoodies in {District} {State}",
      "Malayalam hip hop merch {District}",
      "limited edition artist clothing {District}",
    ],
  },
  "location-town": {
    pageType: "location-town",
    intent: "shop-buy",
    primaryPattern: "hip hop merch in {Town}",
    secondaryKeywords: [
      "streetwear {Town} {District}",
      "oversized hoodie {Town}",
      "graphic tee {Town}",
      "artist merch near {Town}",
    ],
    longTailPatterns: [
      "pre-order hip hop streetwear delivered to {Town} {District}",
      "buy oversized artist hoodies in {Town}",
      "official rapper merch {Town} {State}",
    ],
  },
  category: {
    pageType: "category",
    intent: "shop-buy",
    primaryPattern: "{Category} artist streetwear",
    secondaryKeywords: [
      "buy {Category} online India",
      "limited edition {Category} Kochi",
      "pre-order {Category} AIMWEAR",
      "hip hop {Category} Kerala",
    ],
    longTailPatterns: [
      "heavyweight 480 GSM {Category} for hip hop artists",
      "limited drop artist-designed {Category} India",
      "official AIMWEAR {Category} pre-order",
    ],
  },
  artist: {
    pageType: "artist",
    intent: "artist-brand",
    primaryPattern: "{Artist} merch",
    secondaryKeywords: [
      "official {Artist} merchandise",
      "AIMWEAR x {Artist}",
      "{Artist} limited edition drop",
      "Malayalam hip hop artist merch",
    ],
    longTailPatterns: [
      "buy official {Artist} hoodie and tee online",
      "AIMWEAR x {Artist} capsule collection Kochi",
      "pre-order {Artist} streetwear drop India",
    ],
  },
  genre: {
    pageType: "genre",
    intent: "genre-culture",
    primaryPattern: "{Genre} artist merch",
    secondaryKeywords: [
      "custom {Genre} merch India",
      "{Genre} streetwear Kerala",
      "official {Genre} band merch",
      "artist-designed {Genre} apparel",
    ],
    longTailPatterns: [
      "streetwear and merch for {Genre} musicians in India",
      "limited edition {Genre} artist apparel Kochi",
      "how {Genre} artists launch custom merch drops",
    ],
  },
  b2b: {
    pageType: "b2b",
    intent: "b2b-custom",
    primaryPattern: "custom artist merch in {Location}",
    secondaryKeywords: [
      "custom band merch {Location}",
      "custom rapper merch India",
      "artist apparel production Kochi",
      "limited drop merch manufacturer Kerala",
    ],
    longTailPatterns: [
      "design and produce custom artist merch in {Location}",
      "small-batch pre-order streetwear for musicians in {Location}",
      "official merch partner for DJs and bands in {Location}",
    ],
  },
  event: {
    pageType: "event",
    intent: "event-aura",
    primaryPattern: "AURA 2027 & hip hop events in {City}",
    secondaryKeywords: [
      "AURA 2027 Kochi",
      "AIMWEAR Underground Rap Awards",
      "hip hop events {City}",
      "underground rap showcase Kerala",
    ],
    longTailPatterns: [
      "AIMWEAR Underground Rap Awards 2027 Kochi updates",
      "hip hop cyphers and artist merch pop-up in {City}",
      "live rap and indie music culture {City}",
    ],
  },
  guide: {
    pageType: "guide",
    intent: "genre-culture",
    primaryPattern: "{Title}",
    secondaryKeywords: [
      "hip hop fashion Kerala",
      "artist merch guide India",
      "streetwear styling Kochi",
      "limited drop streetwear",
    ],
    longTailPatterns: [
      "complete guide to {Title} by AIMWEAR Kochi",
      "underground hip hop culture and fashion in Kerala",
    ],
  },
};
