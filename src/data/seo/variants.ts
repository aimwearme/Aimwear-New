export interface FaqEntry {
  question: string;
  answer: string;
}

export function hashSlug(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function pickByHash<T>(items: readonly T[], slug: string, salt = 0): T {
  const idx = (hashSlug(`${slug}:${salt}`) % items.length + items.length) % items.length;
  return items[idx];
}

export const INTRO_VARIANTS: readonly ((vars: {
  primaryKeyword: string;
  place: string;
  parentPlace: string;
  context: string;
}) => string)[] = [
  ({ primaryKeyword, place, parentPlace, context }) =>
    `${place} has its own rhythm, and AIMWEAR brings ${primaryKeyword} directly from our Kochi studio to listeners, dancers, and independent musicians across ${parentPlace}. ${context} Every capsule is developed with real performing artists—built in heavyweight 480 GSM brushed cotton hoodies, sleeveless stage silhouettes, and oversized graphic tees designed for cyphers, studio nights, and daily street wear.`,
  ({ primaryKeyword, place, parentPlace, context }) =>
    `Looking for authentic ${primaryKeyword} without generic mass-market prints? AIMWEAR is an artist-led streetwear and music-merchandise label headquartered in Kochi, Kerala, shipping limited-edition pre-order drops to ${place} and throughout ${parentPlace}. ${context} Each garment is created in collaboration with musicians, producers, and visual artists so the clothing carries the identity of the sound behind it.`,
  ({ primaryKeyword, place, parentPlace, context }) =>
    `From underground stage spotlights to everyday street culture in ${place}, ${primaryKeyword} represents more than a logo on fabric. ${context} At AIMWEAR, we partner directly with hip hop, indie, electronic, classical, and band artists to release small-batch collections—starting with the live MURY capsule—available for pre-order across ${parentPlace}.`,
  ({ primaryKeyword, place, parentPlace, context }) =>
    `Independent music culture in ${place}, ${parentPlace}, deserves apparel crafted with the same discipline as a live set. ${context} AIMWEAR designs ${primaryKeyword} in Kochi using structured boxy cuts, 480 GSM fleece, and water-based screenprints tested under stage lights and built to hold their drape wash after wash.`,
  ({ primaryKeyword, place, parentPlace, context }) =>
    `For collectors, beatmakers, and concert-goers searching for ${primaryKeyword}, AIMWEAR connects Kochi's underground design lab with ${place} and neighboring hubs in ${parentPlace}. ${context} Rather than overproducing seasonal stock, we release tightly curated, artist-backed drops on a pre-order model so every piece remains intentional.`,
  ({ primaryKeyword, place, parentPlace, context }) =>
    `Streetwear and music have always evolved together in ${place}. ${context} AIMWEAR builds ${primaryKeyword} for fans and creators across ${parentPlace} who want heavyweight silhouettes—oversized hoodies, sleeveless hoodies, and graphic tees—rooted in Kerala's fast-rising underground rap and all-genre music ecosystem.`,
  ({ primaryKeyword, place, parentPlace, context }) =>
    `Whether you are heading to a late-night gig, filming a visual session, or building a stage-ready wardrobe in ${place}, AIMWEAR delivers ${primaryKeyword} engineered for movement. ${context} Designed at our Kochi headquarters and available across ${parentPlace}, every drop pairs sonic storytelling with durable construction.`,
  ({ primaryKeyword, place, parentPlace, context }) =>
    `AIMWEAR bridges Kerala's music stages and street fashion with ${primaryKeyword} tailored for ${place} and ${parentPlace}. ${context} From AURA 2027 underground rap initiatives in Kochi to artist-designed capsules like MURY, each release reflects real voices across hip hop, indie, electronic, and live band culture.`,
];

export const CRAFT_BLOCKS: readonly ((place: string) => string)[] = [
  (place) =>
    `Every AIMWEAR garment reaching ${place} follows a clear material standard: 480 GSM heavyweight brushed cotton for hoodies, high-density 32mm mock rib collars on oversized tees, reinforced shoulder seams, and tonal twin-needle stitching. Graphics are developed alongside the featured artist using puff-ink, high-build embroidery, and soft-hand screenprinting.`,
  (place) =>
    `Unlike standard blank merchandise, AIMWEAR patterns are cut specifically for stage movement and street layering in ${place}. Dropped shoulders, boxy torsos, and structured hoods ensure the silhouette holds its shape whether worn over a tee in humid coastal weather or layered during late-night sessions.`,
  (place) =>
    `Our Kochi design workflow treats each capsule like an album release. Before a piece ships to ${place}, prototypes are tested by performing vocalists, DJs, and visual directors for breathability under stage lights, print durability, and clean drape across multiple body frames.`,
  (place) =>
    `Pre-ordering through AIMWEAR keeps production waste low and exclusivity high for supporters in ${place}. Instead of flooding racks with unsold inventory, each drop is produced in limited runs tied to a specific artist chapter, complete with woven neck labels and archival packaging.`,
  (place) =>
    `Beyond apparel, AIMWEAR documents the artists behind every stitch. When you pick up a piece in ${place}, you support an ecosystem connecting Malayalam hip hop, indie bands, electronic producers, and live events such as AURA 2027 in Kochi.`,
];

export const CLOSING_BLOCKS: readonly ((vars: {
  place: string;
  primaryKeyword: string;
}) => string)[] = [
  ({ place, primaryKeyword }) =>
    `Explore the live MURY showcase on our Discovers page or join the AIMWEAR pre-order list to receive early access when new ${primaryKeyword} drops open for ${place}. Artists, DJs, and bands looking to co-create custom merch can connect directly with our Kochi studio.`,
  ({ place, primaryKeyword }) =>
    `Ready to represent independent music culture in ${place}? Browse the current MURY drop designs, check upcoming AURA 2027 updates in Kochi, and reserve your size before the pre-order window closes for ${primaryKeyword}.`,
  ({ place, primaryKeyword }) =>
    `Every AIMWEAR release is built in Kerala and worn across stages nationwide. Follow our ecosystem channels or subscribe for ${primaryKeyword} announcements, restock alerts, and live showcase dates relevant to ${place}.`,
  ({ place, primaryKeyword }) =>
    `From ${place} to Kochi's main stages, AIMWEAR stands behind artists who move music forward. Preview our active capsule silhouettes today or reach out to hello@aimwear.me to collaborate on upcoming ${primaryKeyword} releases.`,
  ({ place, primaryKeyword }) =>
    `Stay ahead of limited-edition ${primaryKeyword} capsules in ${place}. Join our community newsletter for early pre-order links, artist interviews, and AURA 2027 Underground Rap Awards dispatches from Kochi.`,
];

export const FAQ_SETS: readonly ((vars: {
  place: string;
  parentPlace: string;
  primaryKeyword: string;
}) => readonly FaqEntry[])[] = [
  ({ place, primaryKeyword }) => [
    {
      question: `How can I order ${primaryKeyword} from AIMWEAR in ${place}?`,
      answer: `You can explore live designs such as the MURY capsule on the Discovers page and reserve upcoming pieces during open pre-order windows on aimwear.me. Join our newsletter for instant drop notifications.`,
    },
    {
      question: `Where is AIMWEAR based and who designs the clothing?`,
      answer: `AIMWEAR is headquartered in Kochi, Kerala, India. Every collection is co-designed with performing artists across hip hop, rap, indie, electronic, classical, and band music.`,
    },
    {
      question: `What fabric weight and fit does AIMWEAR use for hoodies and tees?`,
      answer: `Our signature hoodies and sleeveless hoodies use heavyweight 480 GSM brushed cotton with a boxy, relaxed drop-shoulder fit, while oversized tees feature structured cotton jersey and thick 32mm rib collars.`,
    },
    {
      question: `Are AIMWEAR drops limited edition?`,
      answer: `Yes. AIMWEAR releases small-batch, limited-edition artist collaborations rather than mass-produced catalog stock, using pre-orders so fans in ${place} and across India can secure authentic pieces.`,
    },
    {
      question: `Can musicians or bands in ${place} collaborate with AIMWEAR on custom merch?`,
      answer: `Yes. Rappers, DJs, singers, and bands can apply through our custom artist merch program or email hello@aimwear.me to co-design and produce capsule collections.`,
    },
  ],
  ({ place, parentPlace, primaryKeyword }) => [
    {
      question: `Does AIMWEAR deliver ${primaryKeyword} to ${place}, ${parentPlace}?`,
      answer: `Yes. AIMWEAR serves supporters across ${place}, ${parentPlace}, and all Indian states and union territories through our online pre-order drops.`,
    },
    {
      question: `What is currently live in the AIMWEAR collection?`,
      answer: `Our Discovers showcase currently highlights the MURY capsule—featuring MURY RISE, MURY VANCE, and MURY FOSTER silhouettes—while the full Shop portal is preparing for launch.`,
    },
    {
      question: `What is AURA 2027 by AIMWEAR?`,
      answer: `AURA (AIMWEAR Underground Rap Awards) 2027 is our flagship live awards and cultural showcase planned for Kochi, celebrating underground hip hop artists, producers, and visual creators.`,
    },
    {
      question: `Only hip hop artists, or other music genres too?`,
      answer: `While rooted in underground hip hop and Malayalam rap, AIMWEAR works across all genres—including indie, electronic, classical, film music, and live bands.`,
    },
  ],
  ({ place, primaryKeyword }) => [
    {
      question: `Why does AIMWEAR use a pre-order model for ${primaryKeyword}?`,
      answer: `Pre-orders let us craft heavyweight 480 GSM garments in exact quantities for each artist drop, maintaining high print and stitching quality without wasteful overproduction.`,
    },
    {
      question: `How do AIMWEAR oversized hoodies fit compared to regular sizes?`,
      answer: `Our hoodies and graphic tees are cut with a relaxed, boxy streetwear silhouette and dropped shoulders. Choose your usual size for an intentional oversized drape.`,
    },
    {
      question: `How can I stay updated on new drops and events near ${place}?`,
      answer: `Subscribe on our homepage or follow @aimwear_me, @aimart, @aimwear_hub, and @aimwear_podcast on Instagram for drop dates, artist features, and event announcements.`,
    },
    {
      question: `How do I contact AIMWEAR HQ in Kochi?`,
      answer: `You can reach client care at hello@aimwear.me, press inquiries at admin@aimwear.me, or call +91 81294 27239 during business hours.`,
    },
  ],
  ({ place, parentPlace, primaryKeyword }) => [
    {
      question: `What makes AIMWEAR ${primaryKeyword} different from generic streetwear in ${place}?`,
      answer: `Each AIMWEAR piece is built around a real artist's story and sound—like Alappuzha's MURY—combining custom puff-ink graphics, tonal embroidery, and 480 GSM fabrics.`,
    },
    {
      question: `Are sleeveless hoodies and oversized tees included in AIMWEAR drops?`,
      answer: `Yes. Our core silhouettes span oversized hoodies, sleeveless stage hoodies, heavyweight graphic tees, caps, and archival accessories.`,
    },
    {
      question: `Can college festivals or collective cyphers in ${parentPlace} partner with AIMWEAR?`,
      answer: `Yes. Collectives, festival organizers, and independent labels across ${parentPlace} can reach out to our Kochi team for custom artist apparel and showcase collaborations.`,
    },
    {
      question: `Is the full AIMWEAR online store open yet?`,
      answer: `The main Shop experience is marked coming soon while final drop logistics are finalized, and live capsule previews are open now on the Discovers page.`,
    },
  ],
  ({ place, primaryKeyword }) => [
    {
      question: `Who is MURY on the AIMWEAR Discovers page?`,
      answer: `MURY is an underground Malayalam rap artist from Alappuzha, Kerala, featured in AIMWEAR's live Discovers capsule alongside custom-designed hoodie, sleeveless hoodie, and tee silhouettes.`,
    },
    {
      question: `How should I care for 480 GSM screenprinted ${primaryKeyword}?`,
      answer: `Wash inside out in cold water with mild detergent and line dry in shade to preserve the heavyweight cotton structure, embroidery, and water-based or puff-ink prints.`,
    },
    {
      question: `Does AIMWEAR offer custom merchandise design for emerging artists in ${place}?`,
      answer: `Yes. Our Kochi studio works with solo artists, DJs, and bands from concept sketching through fabric sourcing and limited-drop release.`,
    },
    {
      question: `Where can I read more about AIMWEAR's story and mission?`,
      answer: `Visit our Our Story and Guides sections to explore how AIMWEAR started in Kerala to give musicians apparel as strong as their music.`,
    },
  ],
  ({ place, parentPlace }) => [
    {
      question: `Are AIMWEAR pieces unisex?`,
      answer: `Yes. All AIMWEAR hoodies, sleeveless hoodies, and oversized tees are designed as unisex streetwear cuts suited for performers and fans alike in ${place}.`,
    },
    {
      question: `What genres does AIMWEAR support in ${parentPlace}?`,
      answer: `We collaborate with hip hop, rap, indie, electronic, classical, film music, and band artists across ${parentPlace} and all of India.`,
    },
    {
      question: `When is AURA 2027 taking place?`,
      answer: `AURA (AIMWEAR Underground Rap Awards) 2027 is scheduled for Kochi, Kerala. Official dates, categories, and venue details are announced through our Events and Updates pages.`,
    },
    {
      question: `How do I verify an official AIMWEAR release?`,
      answer: `All official releases are announced exclusively on aimwear.me and our verified ecosystem handles (@aimwear_me, @aimart, @aimwear_hub, @aimwear_podcast).`,
    },
  ],
];
