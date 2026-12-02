import {
  ARTISTS,
  B2B_LOCATIONS,
  CATEGORIES,
  EVENT_CITIES,
  GENRES,
  GUIDES,
} from "@/data/seo/catalog";
import { TEMPLATE_KEYWORD_MAP } from "@/data/seo/keywords";
import {
  getAllStates,
  getDistrictBySlugs,
  getStateBySlug,
  getTownBySlugs,
} from "./location-tree";
import { assembleProgrammaticPage, countWords, type AssembledPageContent } from "./content-assembler";
import { buildSeoTitle, clampText } from "./metadata";
import { getSeoOverride } from "@/lib/sanity/queries";
import type { LinkGroup } from "@/components/seo/InternalLinkHub";
import type { BreadcrumbItem } from "@/components/seo/Breadcrumbs";

export interface BuiltPageResult {
  path: string;
  content: AssembledPageContent;
  keywords: readonly string[];
  breadcrumbs: readonly BreadcrumbItem[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  imageSrc: string;
  imageAlt: string;
  linkGroups: readonly LinkGroup[];
  highlights?: readonly string[];
}

function defaultEcosystemLinkGroups(): LinkGroup[] {
  return [
    {
      title: "Apparel Categories",
      links: CATEGORIES.map((c) => ({
        label: `Pre-order ${c.name}`,
        href: `/shop/${c.slug}`,
      })),
    },
    {
      title: "Featured Artists",
      links: ARTISTS.slice(0, 5).map((a) => ({
        label: `${a.name} Official Merch`,
        href: `/artist-merch/${a.slug}`,
      })),
    },
    {
      title: "Music Genres",
      links: GENRES.slice(0, 5).map((g) => ({
        label: `${g.name} Artist Merch`,
        href: `/merch-for/${g.slug}`,
      })),
    },
  ];
}

export async function buildStatePageData(stateSlug: string): Promise<BuiltPageResult | null> {
  const state = getStateBySlug(stateSlug);
  if (!state) return null;

  const path = `/hip-hop-merch-in/${state.slug}`;
  const override = await getSeoOverride(path);
  const primaryKeyword = `hip hop merch in ${state.name}`;

  const districtNames = state.districts.map((d) => d.name).join(", ");
  const extraSections = [
    {
      heading: `${state.name} Streetwear & Music Scene`,
      body: `${state.regionNote}${
        districtNames
          ? ` Key districts served across ${state.name} include ${districtNames}, connecting local rap crews, college festivals, and independent bands to AIMWEAR's Kochi studio.`
          : ` Listeners and performing artists across ${state.name} can pre-order limited-edition drops and collaborate directly with AIMWEAR HQ in Kochi, Kerala.`
      }`,
    },
    {
      heading: `Limited Edition Pre-Order Drops in ${state.name}`,
      body: `AIMWEAR operates on focused, artist-backed drops rather than generic catalog stock. Our live MURY capsule—featuring MURY VANCE (480 GSM hoodie), MURY RISE (sleeveless stage hoodie), and MURY FOSTER (32mm-rib oversized tee)—showcases the construction standard delivered across ${state.name}.`,
    },
  ];

  const content = assembleProgrammaticPage({
    slugKey: path,
    title: buildSeoTitle(`Hip Hop Merch & Streetwear in ${state.name}`),
    description: clampText(
      `Artist-designed hoodies, sleeveless hoodies and oversized tees from AIMWEAR, Kochi. Pre-order hip hop streetwear delivered across ${state.name}.`,
      155
    ),
    h1: `Hip Hop Merch & Streetwear in ${state.name}`,
    eyebrow: `AIMWEAR INDIA · ${state.name.toUpperCase()}`,
    primaryKeyword,
    place: state.name,
    parentPlace: "India",
    localContext: state.regionNote,
    extraSections,
    override,
  });

  const districtLinks = state.districts.map((d) => ({
    label: `Hip hop merch in ${d.name}`,
    href: `/hip-hop-merch-in/${state.slug}/${d.slug}`,
  }));

  const otherStatesLinks = getAllStates(1)
    .filter((s) => s.slug !== state.slug)
    .slice(0, 8)
    .map((s) => ({
      label: `Streetwear in ${s.name}`,
      href: `/hip-hop-merch-in/${s.slug}`,
    }));

  return {
    path,
    content,
    keywords: [
      primaryKeyword,
      ...TEMPLATE_KEYWORD_MAP["location-state"].secondaryKeywords.map((k) =>
        k.replace("{State}", state.name)
      ),
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Kerala & India", path: "/hip-hop-merch-in/kerala" },
      { name: state.name, path },
    ],
    primaryCta: { label: `Pre-order hoodies in ${state.name}`, href: "/discovers" },
    secondaryCta: { label: "Custom artist merch", href: "/custom-artist-merch/kochi" },
    imageSrc: "/CROWD IMG/IMG_CROWD (5).jpg",
    imageAlt: `AIMWEAR hip hop merch and streetwear culture for artists in ${state.name}`,
    linkGroups: [
      ...(districtLinks.length > 0
        ? [{ title: `Districts in ${state.name}`, links: districtLinks }]
        : []),
      { title: "More States", links: otherStatesLinks },
      ...defaultEcosystemLinkGroups(),
    ],
  };
}

export async function buildDistrictPageData(
  stateSlug: string,
  districtSlug: string
): Promise<BuiltPageResult | null> {
  const found = getDistrictBySlugs(stateSlug, districtSlug);
  if (!found) return null;
  const { state, district } = found;

  const path = `/hip-hop-merch-in/${state.slug}/${district.slug}`;
  const override = await getSeoOverride(path);
  const primaryKeyword = `hip hop merch in ${district.name}`;
  const townList = district.towns.map((t) => t.name).join(", ");

  const extraSections = [
    {
      heading: `${district.name} Underground & Live Culture`,
      body: `${district.regionNote} Local focus areas include ${district.sceneFocus}. Across ${townList}, AIMWEAR connects performers and streetwear collectors with Kochi-crafted apparel.`,
    },
    {
      heading: `Artist Drops & Pre-Orders for ${district.name}`,
      body: `Fans in ${district.name}, ${state.name}, can explore the live MURY capsule on Discovers or sign up for upcoming drops spanning 480 GSM hoodies, sleeveless hoodies, oversized tees, caps, and accessories.`,
    },
  ];

  const content = assembleProgrammaticPage({
    slugKey: path,
    title: buildSeoTitle(`Hip Hop Merch in ${district.name} District`),
    description: clampText(
      `Pre-order oversized hoodies, sleeveless hoodies and artist tees from AIMWEAR Kochi, delivered to ${district.name}, ${state.name}.`,
      155
    ),
    h1: `Hip Hop Merch & Streetwear in ${district.name}, ${state.name}`,
    eyebrow: `${state.name.toUpperCase()} · ${district.name.toUpperCase()}`,
    primaryKeyword,
    place: district.name,
    parentPlace: state.name,
    localContext: `${district.regionNote} Key hubs include ${townList}.`,
    extraSections,
    override,
  });

  const townLinks = district.towns.map((t) => ({
    label: `Hip hop merch in ${t.name}`,
    href: `/hip-hop-merch-in/${state.slug}/${district.slug}/${t.slug}`,
  }));

  return {
    path,
    content,
    keywords: [
      primaryKeyword,
      ...TEMPLATE_KEYWORD_MAP["location-district"].secondaryKeywords.map((k) =>
        k.replace("{District}", district.name).replace("{State}", state.name)
      ),
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: state.name, path: `/hip-hop-merch-in/${state.slug}` },
      { name: district.name, path },
    ],
    primaryCta: { label: `Pre-order hoodies in ${district.name}`, href: "/discovers" },
    secondaryCta: { label: `Custom merch in ${district.name}`, href: `/custom-artist-merch/${district.slug === "ernakulam" ? "ernakulam" : "kochi"}` },
    imageSrc: "/CROWD IMG/IMG_CROWD (4).jpg",
    imageAlt: `AIMWEAR black oversized hoodie and stage streetwear in ${district.name}, ${state.name}`,
    linkGroups: [
      { title: `Towns in ${district.name}`, links: townLinks },
      ...defaultEcosystemLinkGroups(),
    ],
  };
}

export async function buildTownPageData(
  stateSlug: string,
  districtSlug: string,
  townSlug: string
): Promise<BuiltPageResult | null> {
  const found = getTownBySlugs(stateSlug, districtSlug, townSlug);
  if (!found) return null;
  const { state, district, town } = found;

  const path = `/hip-hop-merch-in/${state.slug}/${district.slug}/${town.slug}`;
  const override = await getSeoOverride(path);
  const primaryKeyword = `hip hop merch in ${town.name}`;

  const nearbyTowns = district.towns.filter((t) => t.slug !== town.slug);
  const nearbyNames = nearbyTowns.map((t) => t.name).join(", ");

  const extraSections = [
    {
      heading: `${town.name} Music & Streetwear Context`,
      body: `${town.note} Within ${district.name} (${state.name}), ${district.sceneFocus} bring together vocalists, DJs, and visual creators.${
        nearbyNames ? ` Supporters in ${town.name} connect closely with nearby hubs including ${nearbyNames}.` : ""
      }`,
    },
    {
      heading: `Available Silhouettes & Custom Artist Drops`,
      body: `From ${town.name} to AIMWEAR HQ in Kochi, supporters can preview MURY VANCE hoodies, MURY RISE sleeveless hoodies, and MURY FOSTER oversized tees. Musicians in ${town.name} can also collaborate with AIMWEAR on custom small-batch capsules.`,
    },
  ];

  const content = assembleProgrammaticPage({
    slugKey: path,
    title: buildSeoTitle(`Hip Hop Merch in ${town.name}, ${state.name}`),
    description: clampText(
      `Artist-designed hoodies, tees and limited drops from AIMWEAR, Kochi. Pre-order hip hop streetwear delivered to ${town.name}, ${district.name}.`,
      155
    ),
    h1: `Hip Hop Merch & Streetwear in ${town.name}, ${district.name}`,
    eyebrow: `${state.name.toUpperCase()} · ${district.name.toUpperCase()}`,
    primaryKeyword,
    place: town.name,
    parentPlace: `${district.name}, ${state.name}`,
    localContext: town.note,
    extraSections,
    override,
  });

  const nearbyLinks = nearbyTowns.map((t) => ({
    label: `Streetwear in ${t.name}`,
    href: `/hip-hop-merch-in/${state.slug}/${district.slug}/${t.slug}`,
  }));

  return {
    path,
    content,
    keywords: [
      primaryKeyword,
      ...TEMPLATE_KEYWORD_MAP["location-town"].secondaryKeywords.map((k) =>
        k.replace("{Town}", town.name).replace("{District}", district.name)
      ),
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: state.name, path: `/hip-hop-merch-in/${state.slug}` },
      { name: district.name, path: `/hip-hop-merch-in/${state.slug}/${district.slug}` },
      { name: town.name, path },
    ],
    primaryCta: { label: `Pre-order hoodies in ${town.name}`, href: "/discovers" },
    secondaryCta: { label: "Collaborate on custom merch", href: "/custom-artist-merch/kochi" },
    imageSrc: "/MURY-HD/MURY-HD-IMG_1.png",
    imageAlt: `AIMWEAR black oversized hoodie for hip hop artists in ${town.name}, ${district.name}`,
    linkGroups: [
      ...(nearbyLinks.length > 0 ? [{ title: `Nearby in ${district.name}`, links: nearbyLinks }] : []),
      ...defaultEcosystemLinkGroups(),
    ],
  };
}

export async function buildCategoryPageData(categorySlug: string): Promise<BuiltPageResult | null> {
  const category = CATEGORIES.find((c) => c.slug === categorySlug.toLowerCase());
  if (!category) return null;

  const path = `/shop/${category.slug}`;
  const override = await getSeoOverride(path);
  const primaryKeyword = `${category.name.toLowerCase()} artist streetwear`;

  const extraSections = [
    {
      heading: `${category.name} Fabric & Silhouette Specs`,
      body: `${category.fabricSpec} ${category.fitSpec}`,
    },
    {
      heading: `Stage Testing & Pre-Order Status`,
      body: `${category.designNotes} ${category.stageUseCase} ${
        category.isLiveInDiscovers && category.featuredPieceName
          ? `Currently featured live in Discovers: ${category.featuredPieceName} (MURY capsule). Full cart checkout opens when the Shop drop goes live—join our pre-order notify list for instant access.`
          : `This category is preparing for upcoming artist drops. Join our pre-order notify list on the homepage to get first access when ${category.name.toLowerCase()} release.`
      }`,
    },
  ];

  const content = assembleProgrammaticPage({
    slugKey: path,
    title: buildSeoTitle(`${category.name} — Artist Streetwear Drops`),
    description: clampText(
      `Pre-order ${category.name.toLowerCase()} from AIMWEAR Kochi. ${category.shortDesc}`,
      155
    ),
    h1: `${category.name} — Limited Edition Artist Streetwear`,
    eyebrow: "AIMWEAR SHOP · KOCHI, KERALA",
    primaryKeyword,
    place: `AIMWEAR ${category.name}`,
    parentPlace: "Kochi, Kerala & India",
    localContext: category.shortDesc,
    extraSections,
    override,
  });

  return {
    path,
    content,
    keywords: [
      primaryKeyword,
      ...TEMPLATE_KEYWORD_MAP.category.secondaryKeywords.map((k) =>
        k.replace("{Category}", category.name.toLowerCase())
      ),
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Shop", path: "/shop" },
      { name: category.name, path },
    ],
    primaryCta: category.isLiveInDiscovers
      ? { label: `Preview ${category.name} in Discovers`, href: "/discovers" }
      : { label: `Notify me for ${category.name} drop`, href: "/#join-aimwear" },
    secondaryCta: { label: "Explore Kerala locations", href: "/hip-hop-merch-in/kerala/ernakulam/kochi" },
    imageSrc: category.imageSrc,
    imageAlt: category.imageAlt,
    linkGroups: defaultEcosystemLinkGroups(),
  };
}

export async function buildArtistPageData(artistSlug: string): Promise<BuiltPageResult | null> {
  const artist = ARTISTS.find((a) => a.slug === artistSlug.toLowerCase());
  if (!artist) return null;

  const path = `/artist-merch/${artist.slug}`;
  const override = await getSeoOverride(path);
  const primaryKeyword = `${artist.name} merch`;

  const extraSections = [
    {
      heading: `${artist.name} — Origin & Sound (${artist.origin})`,
      body: `${artist.bio} Representing ${artist.genre}, ${artist.name} brings authentic regional storytelling to AIMWEAR's artist-led apparel ecosystem.`,
    },
    {
      heading: `AIMWEAR x ${artist.name} Capsule (${artist.dropStatus})`,
      body: `Featured pieces: ${artist.featuredPieces.join(", ")}. Every official ${artist.name} collaboration is crafted in Kochi using heavyweight 480 GSM brushed cotton, structured tees, and custom artist graphics rather than mass-printed blanks.`,
    },
  ];

  const content = assembleProgrammaticPage({
    slugKey: path,
    title: buildSeoTitle(`${artist.name} Merch — AIMWEAR x ${artist.name}`),
    description: clampText(
      `Official ${artist.name} merch by AIMWEAR Kochi. ${artist.genre} artist from ${artist.origin}. Explore limited drops and pre-orders.`,
      155
    ),
    h1: `${artist.name} Merch — AIMWEAR x ${artist.name}`,
    eyebrow: `${artist.genre.toUpperCase()} · ${artist.origin.toUpperCase()}`,
    primaryKeyword,
    place: artist.name,
    parentPlace: artist.origin,
    localContext: artist.bio,
    extraSections,
    override,
  });

  return {
    path,
    content,
    keywords: [
      primaryKeyword,
      ...TEMPLATE_KEYWORD_MAP.artist.secondaryKeywords.map((k) =>
        k.replace("{Artist}", artist.name)
      ),
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Artists", path: "/artists" },
      { name: `${artist.name} Merch`, path },
    ],
    primaryCta:
      artist.dropStatus === "Live in Discovers"
        ? { label: `View ${artist.name} live drop`, href: "/discovers" }
        : { label: `Get ${artist.name} drop alerts`, href: "/#join-aimwear" },
    secondaryCta: { label: "All artist categories", href: "/shop/hoodies" },
    imageSrc: artist.imageSrc,
    imageAlt: artist.imageAlt,
    highlights: artist.storyHighlights,
    linkGroups: defaultEcosystemLinkGroups(),
  };
}

export async function buildGenrePageData(genreSlug: string): Promise<BuiltPageResult | null> {
  const genre = GENRES.find((g) => g.slug === genreSlug.toLowerCase());
  if (!genre) return null;

  const path = `/merch-for/${genre.slug}`;
  const override = await getSeoOverride(path);
  const primaryKeyword = `${genre.name.toLowerCase()} artist merch`;

  const extraSections = [
    {
      heading: `${genre.name} Culture & Stage Identity`,
      body: `${genre.cultureSummary} ${genre.keralaContext}`,
    },
    {
      heading: `Apparel Built for ${genre.name} Artists`,
      body: `${genre.apparelFocus} Recommended silhouettes for ${genre.name.toLowerCase()} acts include ${genre.silhouettes.join(", ")}. Every piece is produced in limited drops with Kochi-based art direction.`,
    },
  ];

  const content = assembleProgrammaticPage({
    slugKey: path,
    title: buildSeoTitle(`${genre.name} Artist Merch & Streetwear`),
    description: clampText(
      `Custom and official ${genre.name.toLowerCase()} artist merch by AIMWEAR, Kochi. Heavyweight hoodies, tees and limited drops for musicians across India.`,
      155
    ),
    h1: `${genre.name} Artist Merch & Stage Streetwear`,
    eyebrow: `ALL-GENRE ECOSYSTEM · ${genre.headlineLabel}`,
    primaryKeyword,
    place: `${genre.name} Artists`,
    parentPlace: "Kerala & India",
    localContext: genre.cultureSummary,
    extraSections,
    override,
  });

  return {
    path,
    content,
    keywords: [
      primaryKeyword,
      ...TEMPLATE_KEYWORD_MAP.genre.secondaryKeywords.map((k) =>
        k.replace("{Genre}", genre.name.toLowerCase())
      ),
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Genres", path: "/merch-for/hip-hop" },
      { name: genre.name, path },
    ],
    primaryCta: { label: `Collaborate for ${genre.name} merch`, href: "/custom-artist-merch/kochi" },
    secondaryCta: { label: "Explore live MURY drop", href: "/discovers" },
    imageSrc: genre.imageSrc,
    imageAlt: genre.imageAlt,
    linkGroups: defaultEcosystemLinkGroups(),
  };
}

export async function buildB2bPageData(locationSlug: string): Promise<BuiltPageResult | null> {
  const loc = B2B_LOCATIONS.find((l) => l.slug === locationSlug.toLowerCase());
  if (!loc) return null;

  const path = `/custom-artist-merch/${loc.slug}`;
  const override = await getSeoOverride(path);
  const primaryKeyword = `custom artist merch in ${loc.name}`;

  const extraSections = [
    {
      heading: `How AIMWEAR Partners With Artists in ${loc.name}`,
      body: `${loc.sceneContext} ${loc.productionNote}`,
    },
    {
      heading: `From Concept Sketch to Pre-Order Drop`,
      body: `Our collaboration scope covers ${loc.collaborationScope.join("; ")}. Whether you are an independent rapper, DJ, classical fusion ensemble, or touring band in ${loc.name}, AIMWEAR builds merch that reflects your sound.`,
    },
  ];

  const content = assembleProgrammaticPage({
    slugKey: path,
    title: buildSeoTitle(`Custom Artist Merch in ${loc.name}`),
    description: clampText(
      `Design and launch custom artist, DJ and band merch in ${loc.name} with AIMWEAR Kochi. 480 GSM hoodies, tees & pre-order drops.`,
      155
    ),
    h1: `Custom Artist & Band Merch in ${loc.name}`,
    eyebrow: `ARTIST COLLABORATIONS · ${loc.name.toUpperCase()}, ${loc.state.toUpperCase()}`,
    primaryKeyword,
    place: loc.name,
    parentPlace: loc.state,
    localContext: loc.sceneContext,
    extraSections,
    override,
  });

  return {
    path,
    content,
    keywords: [
      primaryKeyword,
      ...TEMPLATE_KEYWORD_MAP.b2b.secondaryKeywords.map((k) =>
        k.replace("{Location}", loc.name)
      ),
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Custom Artist Merch", path: "/custom-artist-merch/kochi" },
      { name: loc.name, path },
    ],
    primaryCta: { label: "Apply / Collaborate (hello@aimwear.me)", href: "mailto:hello@aimwear.me?subject=Custom%20Artist%20Merch%20Collaboration" },
    secondaryCta: { label: "See MURY case study", href: "/artist-merch/mury" },
    imageSrc: "/CROWD IMG/IMG_CROWD (6).jpg",
    imageAlt: `Custom artist and band merch collaboration in ${loc.name} by AIMWEAR`,
    highlights: loc.collaborationScope,
    linkGroups: defaultEcosystemLinkGroups(),
  };
}

export async function buildEventCityPageData(citySlug: string): Promise<BuiltPageResult | null> {
  const ev = EVENT_CITIES.find((c) => c.slug === citySlug.toLowerCase());
  if (!ev) return null;

  const path = `/events/${ev.slug}`;
  const override = await getSeoOverride(path);
  const primaryKeyword = `AURA 2027 & hip hop events in ${ev.city}`;

  const extraSections = [
    {
      heading: `${ev.eventTitle}`,
      body: `${ev.summary} Location focus: ${ev.venueNote}.`,
    },
    {
      heading: `Streetwear, Cyphers & Artist Dispatches`,
      body: `Every AIMWEAR showcase pairs live underground performance with archival apparel releases. Supporters in ${ev.city}, ${ev.state}, can follow official AURA 2027 schedules, artist lineups, and drop announcements directly on aimwear.me.`,
    },
  ];

  const content = assembleProgrammaticPage({
    slugKey: path,
    title: buildSeoTitle(`AURA 2027 & Hip Hop Events in ${ev.city}`),
    description: clampText(
      `AURA 2027 AIMWEAR Underground Rap Awards and live hip hop event updates for ${ev.city}, ${ev.state}.`,
      155
    ),
    h1: `${ev.eventTitle} — ${ev.city}`,
    eyebrow: `AURA ${ev.eventYear} · ${ev.city.toUpperCase()}`,
    primaryKeyword,
    place: ev.city,
    parentPlace: ev.state,
    localContext: ev.summary,
    extraSections,
    override,
  });

  return {
    path,
    content,
    keywords: [
      primaryKeyword,
      ...TEMPLATE_KEYWORD_MAP.event.secondaryKeywords.map((k) =>
        k.replace("{City}", ev.city)
      ),
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Events", path: "/events" },
      { name: ev.city, path },
    ],
    primaryCta: { label: "Explore AURA 2027 hub", href: "/aura-awards" },
    secondaryCta: { label: "Join event updates", href: "/#join-aimwear" },
    imageSrc: "/UPDATES/UPDDATES_1.webp",
    imageAlt: `AURA 2027 AIMWEAR Underground Rap Awards event updates for ${ev.city}`,
    highlights: ev.highlights,
    linkGroups: defaultEcosystemLinkGroups(),
  };
}

export async function buildGuidePageData(slug: string): Promise<BuiltPageResult | null> {
  const guide = GUIDES.find((g) => g.slug === slug.toLowerCase());
  if (!guide) return null;

  const path = `/guides/${guide.slug}`;
  const override = await getSeoOverride(path);

  const sections = guide.sections.map((s) => ({ heading: s.heading, body: s.body }));
  const closing =
    "Want to explore AIMWEAR's latest artist-designed streetwear? Preview the live MURY drop on Discovers, follow AURA 2027 Kochi updates, or email hello@aimwear.me to collaborate.";

  const h1 = override?.h1?.trim() || guide.title;
  const intro = override?.intro?.trim() || guide.intro;
  const wordCount = countWords(
    [
      h1,
      intro,
      ...sections.flatMap((s) => [s.heading, s.body]),
      closing,
      ...guide.faqs.flatMap((f) => [f.question, f.answer]),
    ].join(" ")
  );

  return {
    path,
    content: {
      title: override?.title?.trim() || clampText(guide.metaTitle, 60),
      description: override?.description?.trim() || clampText(guide.metaDescription, 155),
      h1,
      eyebrow: `AIMWEAR GUIDE · ${guide.category.toUpperCase()} · ${guide.readTime.toUpperCase()}`,
      intro,
      sections,
      closing,
      faqs: guide.faqs,
      wordCount,
      shouldNoindex: Boolean(override?.noindex) || wordCount < 350,
    },
    keywords: [
      guide.title,
      ...TEMPLATE_KEYWORD_MAP.guide.secondaryKeywords,
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides/hip-hop-fashion-in-kerala" },
      { name: guide.category, path },
    ],
    primaryCta: { label: "Discover MURY capsule", href: "/discovers" },
    secondaryCta: { label: "All guides & updates", href: "/news" },
    imageSrc: guide.imageSrc,
    imageAlt: guide.imageAlt,
    linkGroups: [
      {
        title: "More AIMWEAR Guides",
        links: GUIDES.filter((g) => g.slug !== guide.slug).map((g) => ({
          label: g.title,
          href: `/guides/${g.slug}`,
        })),
      },
      ...defaultEcosystemLinkGroups(),
    ],
  };
}
