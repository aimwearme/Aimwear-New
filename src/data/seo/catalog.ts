import type { FaqEntry } from "./variants";

export interface CategoryRecord {
  slug: string;
  name: string;
  singular: string;
  shortDesc: string;
  fabricSpec: string;
  fitSpec: string;
  designNotes: string;
  stageUseCase: string;
  imageSrc: string;
  imageAlt: string;
  isLiveInDiscovers: boolean;
  featuredPieceName?: string;
}

export interface ArtistRecord {
  slug: string;
  name: string;
  origin: string;
  genre: string;
  bio: string;
  storyHighlights: readonly string[];
  dropStatus: "Live in Discovers" | "Upcoming Capsule";
  featuredPieces: readonly string[];
  imageSrc: string;
  imageAlt: string;
}

export interface GenreRecord {
  slug: string;
  name: string;
  headlineLabel: string;
  cultureSummary: string;
  apparelFocus: string;
  keralaContext: string;
  silhouettes: readonly string[];
  imageSrc: string;
  imageAlt: string;
}

export interface B2bLocationRecord {
  slug: string;
  name: string;
  state: string;
  sceneContext: string;
  productionNote: string;
  collaborationScope: readonly string[];
}

export interface EventCityRecord {
  slug: string;
  city: string;
  state: string;
  eventTitle: string;
  eventYear: string;
  venueNote: string;
  summary: string;
  highlights: readonly string[];
}

export interface GuideRecord {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  intro: string;
  sections: readonly { heading: string; body: string }[];
  faqs: readonly FaqEntry[];
  imageSrc: string;
  imageAlt: string;
}

export const CATEGORIES: readonly CategoryRecord[] = [
  {
    slug: "hoodies",
    name: "Hoodies",
    singular: "Oversized Hoodie",
    shortDesc: "Heavyweight 480 GSM brushed-cotton hoodies co-designed with performing hip hop and indie artists.",
    fabricSpec: "480 GSM heavyweight brushed cotton fleece with structured double-layer hood and tonal twin-needle seams.",
    fitSpec: "Boxy drop-shoulder streetwear cut engineered to hold crisp volume on stage and in daily rotation.",
    designNotes: "Raised puff-ink chest marks, tonal sleeve embroidery, and custom woven AIMWEAR neck labels.",
    stageUseCase: "Built for late-night studio sessions, outdoor cyphers, and festival headline sets across India.",
    imageSrc: "/MURY-HD/MURY-HD-IMG_1.png",
    imageAlt: "AIMWEAR black oversized hoodie MURY VANCE for hip hop artists in Kochi",
    isLiveInDiscovers: true,
    featuredPieceName: "MURY VANCE Hoodie",
  },
  {
    slug: "sleeveless-hoodies",
    name: "Sleeveless Hoodies",
    singular: "Sleeveless Hoodie",
    shortDesc: "Structured sleeveless stage hoodies built for high-energy live performances and humid coastal climates.",
    fabricSpec: "480 GSM heavyweight cotton with raw-edge or reinforced armhole binding and structured twill collar accents.",
    fitSpec: "Relaxed sleeveless silhouette allowing unrestricted arm movement for MCs, drummers, and street dancers.",
    designNotes: "Concealed placket details, utility chest stitching, and graphic back prints inspired by Kerala street posters.",
    stageUseCase: "Tailored for Kochi humidity, high-output club stages, and layered over long-sleeve or graphic tees.",
    imageSrc: "/MURY-SHD/MURY-SHD-IMG_1.png",
    imageAlt: "AIMWEAR sleeveless hoodie MURY RISE designed for Kerala stage performers",
    isLiveInDiscovers: true,
    featuredPieceName: "MURY RISE Sleeveless Hoodie",
  },
  {
    slug: "oversized-tees",
    name: "Oversized Tees",
    singular: "Oversized Graphic Tee",
    shortDesc: "Boxy heavyweight graphic tees with thick 32mm mock rib collars and soft-hand water-based prints.",
    fabricSpec: "Heavyweight combed cotton jersey with a dense 32mm high-density cotton neck rib that resists sagging.",
    fitSpec: "Dropped shoulder and extended sleeve proportion borrowed from underground studio and cypher uniforms.",
    designNotes: "Water-based soft-hand screenprints and archival typography that stays sharp wash after wash.",
    stageUseCase: "All-day streetwear staple for Kerala's tropical climate, studio rehearsals, and summer tour merch.",
    imageSrc: "/MURY-TS/MURY-TS-IMG_1.png",
    imageAlt: "AIMWEAR oversized graphic tee MURY FOSTER with custom screenprint in Kochi",
    isLiveInDiscovers: true,
    featuredPieceName: "MURY FOSTER Oversized Tee",
  },
  {
    slug: "caps",
    name: "Caps",
    singular: "Streetwear Cap",
    shortDesc: "Structured six-panel and unstructured dad caps featuring embroidered AIMWEAR and artist capsule marks.",
    fabricSpec: "Heavy brushed cotton twill with tonal stitched eyelets, internal sweatband, and adjustable metal clasp.",
    fitSpec: "Balanced mid-crown profile suited for daily street wear, DJ booths, and outdoor festival crowds.",
    designNotes: "High-density tonal embroidery and subtle underside brim detailing tied to each seasonal drop.",
    stageUseCase: "Completes stage and off-duty uniforms alongside AIMWEAR oversized tees and hoodies.",
    imageSrc: "/CROWD IMG/IMG_CROWD (5).jpg",
    imageAlt: "AIMWEAR artist headwear and streetwear at live hip hop show in Kochi",
    isLiveInDiscovers: false,
  },
  {
    slug: "accessories",
    name: "Accessories",
    singular: "Artist Drop Accessory",
    shortDesc: "Limited archival accessories—totes, woven patches, and studio-ready essentials built alongside apparel drops.",
    fabricSpec: "Heavyweight canvas, woven jacquard labels, and custom metal hardware matching our garment capsules.",
    fitSpec: "Functional everyday carry and collectible tour pieces produced in small pre-order batches.",
    designNotes: "Minimal monochrome branding paired with artist-specific iconography from AIMWEAR collaborations.",
    stageUseCase: "Designed for vinyl crates, lyric notebooks, cables, and festival essentials.",
    imageSrc: "/CROWD IMG/IMG_CROWD (3).webp",
    imageAlt: "AIMWEAR underground hip hop accessories and collective culture in Kerala",
    isLiveInDiscovers: false,
  },
];

export const ARTISTS: readonly ArtistRecord[] = [
  {
    slug: "mury",
    name: "MURY",
    origin: "Alappuzha, Kerala",
    genre: "Malayalam Hip Hop / Rap",
    bio: "Born in Alappuzha, MURY transitioned from video editing into one of Kerala's sharpest underground rap voices. Inspired by raw storytelling and driven by self-written tracks like 'Dhey Mury' (produced by Radsnow), he represents the grassroots energy of Kerala hip hop.",
    storyHighlights: [
      "Started in Alappuzha, picking up the mic out of pure passion for underground rap storytelling.",
      "Co-created the breakout track 'Dhey Mury' with producer Radsnow, resonating across streaming platforms.",
      "Left behind full-time video editing to commit to live stage performances and Kerala's hip hop movement.",
      "Headlined AIMWEAR's live Discovers capsule with three signature silhouettes: MURY VANCE, MURY RISE, and MURY FOSTER.",
    ],
    dropStatus: "Live in Discovers",
    featuredPieces: ["MURY VANCE (Hoodie)", "MURY RISE (Sleeveless Hoodie)", "MURY FOSTER (Oversized Tee)"],
    imageSrc: "/MURY/MURY IMG_1.png",
    imageAlt: "MURY Malayalam hip hop artist merch collaboration with AIMWEAR Kochi",
  },
  {
    slug: "radsnow",
    name: "RADSNOW",
    origin: "Kerala, India",
    genre: "Hip Hop Producer / Sound Architect",
    bio: "Producer behind standout underground Malayalam rap records including MURY's 'Dhey Mury', shaping heavy drum pockets and nocturnal synth textures for Kerala's new wave.",
    storyHighlights: [
      "Architect of hard-hitting underground Malayalam hip hop instrumentals.",
      "Frequent collaborator with emerging Kochi and Alappuzha lyricists.",
      "Part of the AIMWEAR artist roster featured in our 3D collective gallery.",
    ],
    dropStatus: "Upcoming Capsule",
    featuredPieces: ["Producer Capsule (Coming Soon)"],
    imageSrc: "/ARTISTS/RADSNOW_1.webp",
    imageAlt: "RADSNOW hip hop producer official artist profile on AIMWEAR",
  },
  {
    slug: "am7u",
    name: "AM7U",
    origin: "Kerala, India",
    genre: "Underground Hip Hop",
    bio: "Featured collective artist in the AIMWEAR roster bringing contemporary trap cadences and stage presence to Kerala's independent rap circuit.",
    storyHighlights: [
      "Featured artist in the AIMWEAR collective archive.",
      "Blends modern melodic flows with grassroots Kerala stage energy.",
    ],
    dropStatus: "Upcoming Capsule",
    featuredPieces: ["Artist Capsule (Coming Soon)"],
    imageSrc: "/ARTISTS/AM7U_1.webp",
    imageAlt: "AM7U underground hip hop artist featured by AIMWEAR Kerala",
  },
  {
    slug: "boffin-boy",
    name: "BOFFIN BOY",
    origin: "Kerala, India",
    genre: "Hip Hop / Rap",
    bio: "Independent hip hop vocalist and performer represented in the AIMWEAR artist dome, pushing experimental cadence and DIY visual culture.",
    storyHighlights: [
      "Active performer in Kerala's independent hip hop showcase ecosystem.",
      "Part of the AIMWEAR artist collective shaping upcoming apparel collaborations.",
    ],
    dropStatus: "Upcoming Capsule",
    featuredPieces: ["Artist Capsule (Coming Soon)"],
    imageSrc: "/ARTISTS/BOFFIN%20BOY_1.webp",
    imageAlt: "BOFFIN BOY Kerala rap artist merch profile on AIMWEAR",
  },
  {
    slug: "fidal-das",
    name: "FIDAL DAS",
    origin: "Kerala, India",
    genre: "Hip Hop / Indie",
    bio: "Cross-genre artist and performer featured in the AIMWEAR ecosystem, bridging narrative songwriting with modern street aesthetics.",
    storyHighlights: [
      "Known for expressive live delivery and visual-first releases.",
      "Collaborating within AIMWEAR's Kochi-rooted artist community.",
    ],
    dropStatus: "Upcoming Capsule",
    featuredPieces: ["Artist Capsule (Coming Soon)"],
    imageSrc: "/ARTISTS/FIDAL%20DAS_1.webp",
    imageAlt: "FIDAL DAS independent musician featured on AIMWEAR",
  },
  {
    slug: "kali",
    name: "KALI",
    origin: "Kerala, India",
    genre: "Underground Rap",
    bio: "Fierce underground rap voice in the AIMWEAR collective, bringing raw intensity and unfiltered lyricism to Kerala's live cyphers.",
    storyHighlights: [
      "Recognized in Kerala's underground cypher and showcase circuit.",
      "Featured in AIMWEAR's artist collective dome.",
    ],
    dropStatus: "Upcoming Capsule",
    featuredPieces: ["Artist Capsule (Coming Soon)"],
    imageSrc: "/ARTISTS/KALI_1.webp",
    imageAlt: "KALI underground rap artist merch profile on AIMWEAR",
  },
  {
    slug: "noidsensi",
    name: "NOIDSENSI",
    origin: "Kerala, India",
    genre: "Alternative Hip Hop / Electronic",
    bio: "Genre-bending artist exploring atmospheric production and alternative hip hop textures within the AIMWEAR collective.",
    storyHighlights: [
      "Blends electronic sound design with alternative rap phrasing.",
      "Part of AIMWEAR's cross-genre artist network in Kochi and Kerala.",
    ],
    dropStatus: "Upcoming Capsule",
    featuredPieces: ["Artist Capsule (Coming Soon)"],
    imageSrc: "/ARTISTS/NOIDSENSI_1.webp",
    imageAlt: "NOIDSENSI alternative hip hop artist on AIMWEAR",
  },
  {
    slug: "slaya-music",
    name: "SLAYA MUSIC",
    origin: "Kerala, India",
    genre: "Hip Hop / Performance",
    bio: "High-impact stage performer and recording artist connected with AIMWEAR's underground music and streetwear ecosystem.",
    storyHighlights: [
      "Built for high-energy live stage sets and visual storytelling.",
      "Featured in the AIMWEAR collective roster.",
    ],
    dropStatus: "Upcoming Capsule",
    featuredPieces: ["Artist Capsule (Coming Soon)"],
    imageSrc: "/ARTISTS/SLAYA%20MUSIC_1.webp",
    imageAlt: "SLAYA MUSIC hip hop artist profile on AIMWEAR",
  },
];

export const GENRES: readonly GenreRecord[] = [
  {
    slug: "hip-hop",
    name: "Hip Hop",
    headlineLabel: "HIP HOP",
    cultureSummary: "From cypher circles in Kochi and Alappuzha to national stages, hip hop is the founding pulse of AIMWEAR.",
    apparelFocus: "Boxy 480 GSM hoodies, sleeveless stage layers, and heavyweight graphic tees built for movement.",
    keralaContext: "Malayalam hip hop has surged into an authentic storytelling movement, backed by AURA 2027 and artist-led capsules like MURY.",
    silhouettes: ["480 GSM Oversized Hoodies", "Sleeveless Stage Hoodies", "32mm Rib Graphic Tees"],
    imageSrc: "/CROWD IMG/HOME CROWD.jpg",
    imageAlt: "Hip hop crowd and artist merch culture by AIMWEAR in Kochi",
  },
  {
    slug: "rap",
    name: "Rap",
    headlineLabel: "UNDERGROUND RAP",
    cultureSummary: "Lyric-first underground rap demands merchandise that feels as unfiltered and intentional as the verses.",
    apparelFocus: "Custom puff-ink typography, tonal embroidery, and numbered limited drops tied to singles and EPs.",
    keralaContext: "With AURA (AIMWEAR Underground Rap Awards) 2027 coming to Kochi, rappers across Kerala have a dedicated platform for both sound and style.",
    silhouettes: ["Limited Edition Lyricist Hoodies", "Tour Graphic Tees", "Embroidered Caps"],
    imageSrc: "/MURY/MURY IMG_2.png",
    imageAlt: "Underground rap artist performing in AIMWEAR streetwear",
  },
  {
    slug: "indie",
    name: "Indie",
    headlineLabel: "INDIE MUSIC",
    cultureSummary: "Independent singer-songwriters and alt-indie acts use merch as a direct, sustainable bond with listeners.",
    apparelFocus: "Minimalist monochrome silhouettes, soft-hand water-based prints, and timeless archival cuts.",
    keralaContext: "Kerala's café, coastal, and college indie scenes—from Fort Kochi to Varkala—thrive on small-batch, design-forward apparel.",
    silhouettes: ["Minimalist Oversized Tees", "Heavyweight Pullover Hoodies", "Canvas Totes"],
    imageSrc: "/CROWD IMG/IMG_CROWD (4).jpg",
    imageAlt: "Indie artists performing on stage in AIMWEAR minimalist streetwear",
  },
  {
    slug: "electronic",
    name: "Electronic",
    headlineLabel: "ELECTRONIC & DJ",
    cultureSummary: "DJs, beatmakers, and live electronic producers need breathable, structured gear for dark booths and late-night sets.",
    apparelFocus: "Sleeveless hoodies, tonal monochrome graphics, and clean reflective or high-contrast details.",
    keralaContext: "Kochi, Bengaluru, and Goa electronic collectives bridge club nights with visual art and capsule streetwear.",
    silhouettes: ["Sleeveless Booth Hoodies", "Boxy Studio Tees", "Structured Caps"],
    imageSrc: "/CROWD IMG/IMG_CROWD (1).webp",
    imageAlt: "Electronic DJ and club lighting with AIMWEAR streetwear",
  },
  {
    slug: "classical",
    name: "Classical",
    headlineLabel: "CLASSICAL & FUSION",
    cultureSummary: "Classical vocalists, percussionists, and contemporary fusion ensembles deserve modern merch rooted in heritage.",
    apparelFocus: "Refined typographic layouts, tonal embroidery, and archival heavyweight cotton celebrating mastery.",
    keralaContext: "From Carnatic and Hindustani concert halls to Thrissur percussion-meets-modern fusion stages, AIMWEAR honors classical discipline.",
    silhouettes: ["Tonal Embroidered Hoodies", "Archival Graphic Tees", "Collector Accessories"],
    imageSrc: "/CROWD IMG/IMG_CROWD (3).webp",
    imageAlt: "Classical and fusion musicians collaborating with AIMWEAR",
  },
  {
    slug: "film-music",
    name: "Film Music",
    headlineLabel: "FILM MUSIC",
    cultureSummary: "Playback singers, composers, and soundtrack collectives shape South India's biggest cultural moments.",
    apparelFocus: "Premium tour and soundtrack release capsules crafted with studio-grade fabrics and clean art direction.",
    keralaContext: "Malayalam cinema and soundtrack culture command loyal fanbases ready for official, design-led merchandise.",
    silhouettes: ["Soundtrack Capsule Hoodies", "Tour Oversized Tees", "Limited Edition Caps"],
    imageSrc: "/CROWD IMG/IMG_CROWD (2).webp",
    imageAlt: "Live film music concert stage with AIMWEAR artist apparel",
  },
  {
    slug: "bands",
    name: "Bands",
    headlineLabel: "LIVE BANDS",
    cultureSummary: "Rock, metal, folk-fusion, and college bands rely on durable tour merch that fans actually wear beyond the gig.",
    apparelFocus: "480 GSM hoodies, heavyweight tour tees with setlist/art prints, and pre-order drop fulfillment.",
    keralaContext: "Kerala's storied band culture—from Kochi to Kottayam and Thrissur—now has a local streetwear partner built for stage grit.",
    silhouettes: ["Band Tour Hoodies", "Heavyweight Graphic Tees", "Sleeveless Stage Hoodies"],
    imageSrc: "/CROWD IMG/IMG_CROWD (6).jpg",
    imageAlt: "Live band performing on stage wearing AIMWEAR streetwear",
  },
];

export const B2B_LOCATIONS: readonly B2bLocationRecord[] = [
  {
    slug: "kochi",
    name: "Kochi",
    state: "Kerala",
    sceneContext: "AIMWEAR's home base in Kochi lets local rappers, DJs, bands, and labels meet directly with our design team for fabric selection and sample reviews.",
    productionNote: "Zero-inventory pre-order drops or tight small-batch capsules engineered in 480 GSM cotton and high-density prints.",
    collaborationScope: ["Custom silhouette & graphic art direction", "Pre-order drop page & audience launch", "Stage & music-video wardrobe styling"],
  },
  {
    slug: "ernakulam",
    name: "Ernakulam",
    state: "Kerala",
    sceneContext: "Serving creators across Kakkanad, Aluva, Edappally, and Fort Kochi with end-to-end artist merchandise design and release support.",
    productionNote: "Built around 480 GSM hoodies, sleeveless hoodies, and 32mm rib oversized tees rather than cheap promotional blanks.",
    collaborationScope: ["EP & album capsule collections", "College festival & collective drops", "Limited numbered editions"],
  },
  {
    slug: "kerala",
    name: "Kerala",
    state: "India",
    sceneContext: "Supporting musicians across all 14 districts—from Alappuzha and Thiruvananthapuram to Thrissur, Kozhikode, and Kannur.",
    productionNote: "Artists bring the sound and story; AIMWEAR handles garment architecture, print testing, and pre-order fulfillment.",
    collaborationScope: ["All-genre artist merch (hip hop, indie, bands, classical)", "Tour & showcase merch booths", "Story-driven editorial photography"],
  },
  {
    slug: "thiruvananthapuram",
    name: "Thiruvananthapuram",
    state: "Kerala",
    sceneContext: "Partnering with capital-city campus bands, underground MCs, and coastal electronic collectives on signature apparel drops.",
    productionNote: "Breathable oversized tees and sleeveless hoodies tailored for southern coastal stages.",
    collaborationScope: ["Campus fest & cypher merch", "Solo artist debut capsules", "Pre-order fan fulfillment"],
  },
  {
    slug: "kozhikode",
    name: "Kozhikode",
    state: "Kerala",
    sceneContext: "Working with Malabar's live bands, rap crews, and visual artists to turn local musical identity into wearable drops.",
    productionNote: "Heavyweight brushed cotton and soft-hand water-based prints engineered for longevity.",
    collaborationScope: ["Collective merch lines", "Live gig capsule drops", "Custom embroidered headwear"],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    sceneContext: "Collaborating with Bengaluru's hip hop venues, electronic DJs, and touring South Indian acts from our Kochi studio.",
    productionNote: "Consistent 480 GSM fleece and boxy tees shipped directly for album launches and club tours.",
    collaborationScope: ["Touring artist merch", "Electronic label capsules", "Limited pre-order drops"],
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    sceneContext: "Building bilingual Tamil-Malayalam artist merch, studio hoodies, and graphic tees for Chennai's vibrant music scene.",
    productionNote: "Custom typography and stage-tested lightweight-to-heavyweight cotton builds.",
    collaborationScope: ["Independent rap & gaana capsules", "Composer & studio merch", "Pan-South tour drops"],
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    sceneContext: "Partnering with Mumbai's gully rap storytellers, indie bands, and video directors seeking distinctive South Indian craftsmanship.",
    productionNote: "Small-batch artist-first production with zero generic catalog templates.",
    collaborationScope: ["Music video capsule pieces", "Label & collective drops", "Limited edition pre-orders"],
  },
  {
    slug: "delhi",
    name: "Delhi",
    state: "Delhi",
    sceneContext: "Supplying North India's battle-rap and electronic scenes with heavyweight 480 GSM winter hoodies and structured tees.",
    productionNote: "Heavy fleece weights ideal for Delhi winters and outdoor festival layering.",
    collaborationScope: ["Winter heavyweight hoodie drops", "Hip hop crew capsules", "Official artist pre-orders"],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    sceneContext: "Helping Hyderabad's Deccan hip hop artists, DJs, and live bands launch credible, design-led merchandise.",
    productionNote: "From concept boards in Kochi to nationwide pre-order delivery.",
    collaborationScope: ["Deccan rap artist merch", "Club night & DJ capsules", "Custom graphic tee drops"],
  },
];

export const EVENT_CITIES: readonly EventCityRecord[] = [
  {
    slug: "kochi",
    city: "Kochi",
    state: "Kerala",
    eventTitle: "AURA 2027 — AIMWEAR Underground Rap Awards",
    eventYear: "2027",
    venueNote: "Kochi, Kerala (HQ & Flagship Host City)",
    summary: "AURA (AIMWEAR Underground Rap Awards) 2027 comes to Kochi to honor underground hip hop artists, lyricists, producers, and visual pioneers shaping Kerala and Indian street culture.",
    highlights: [
      "Celebrating Malayalam and Indian underground rap pioneers across performance, production, and visual categories.",
      "Live cyphers, artist showcase sets, and exclusive AURA 2027 commemorative streetwear drops.",
      "Hosted in AIMWEAR's home city of Kochi with full coverage via Updates and @aimwear_me.",
    ],
  },
  {
    slug: "ernakulam",
    city: "Ernakulam",
    state: "Kerala",
    eventTitle: "AIMWEAR Live Cyphers & AURA 2027 Road to Kochi",
    eventYear: "2027",
    venueNote: "Ernakulam District, Kerala",
    summary: "Ernakulam hosts the creative build-up to AURA 2027—bringing together beatmakers, MCs, and streetwear collectors across Kochi, Kakkanad, and Fort Kochi.",
    highlights: [
      "Community showcases spotlighting emerging Ernakulam and Alappuzha rap talent.",
      "Pop-up previews of limited-edition AIMWEAR artist capsules.",
      "Direct artist registration and updates via aimwear.me.",
    ],
  },
  {
    slug: "thiruvananthapuram",
    city: "Thiruvananthapuram",
    state: "Kerala",
    eventTitle: "AIMWEAR South Kerala Showcase & AURA 2027 Dispatches",
    eventYear: "2027",
    venueNote: "Thiruvananthapuram, Kerala",
    summary: "Connecting southern Kerala's campus cyphers, indie bands, and electronic artists into the AURA 2027 Kochi awards ecosystem.",
    highlights: [
      "Spotlight on emerging Thiruvananthapuram lyricists and beat producers.",
      "Pre-order access to artist-designed hoodies and tees.",
      "Travel & showcase updates for AURA 2027 in Kochi.",
    ],
  },
  {
    slug: "kozhikode",
    city: "Kozhikode",
    state: "Kerala",
    eventTitle: "AIMWEAR Malabar Cypher & AURA 2027 Updates",
    eventYear: "2027",
    venueNote: "Kozhikode, Kerala",
    summary: "Bridging Malabar's beachside rap culture and indie bands with AIMWEAR's flagship AURA 2027 awards in Kochi.",
    highlights: [
      "Highlighting North Kerala voices in Malayalam hip hop and indie.",
      "Limited drop alerts and community meetups.",
      "Official AURA 2027 announcements from AIMWEAR HQ.",
    ],
  },
  {
    slug: "bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    eventTitle: "AIMWEAR South India Collective & AURA 2027",
    eventYear: "2027",
    venueNote: "Bengaluru, Karnataka",
    summary: "Connecting Bengaluru's pan-South hip hop and electronic community to Kochi's AURA 2027 Underground Rap Awards and limited apparel drops.",
    highlights: [
      "Cross-state collaborations between Kerala and Karnataka independent artists.",
      "Early access to AIMWEAR artist capsules and showcase tickets.",
      "Live dispatches via @aimwear_me and @aimwear_podcast.",
    ],
  },
];

export const GUIDES: readonly GuideRecord[] = [
  {
    slug: "hip-hop-fashion-in-kerala",
    title: "Hip Hop Fashion in Kerala: From Underground Cyphers to Kochi Streetwear",
    metaTitle: "Hip Hop Fashion in Kerala | AIMWEAR Guide",
    metaDescription: "Explore how Malayalam hip hop and underground rap in Kochi and Alappuzha shaped Kerala's artist-led streetwear movement.",
    category: "Culture",
    readTime: "4 min read",
    intro: "Kerala's hip hop wave did not borrow its voice—it built one in Malayalam, rooted in coastal towns, college corridors, and bedroom studios from Alappuzha to Kochi and Kannur. Alongside the music came a demand for clothing that felt just as intentional.",
    sections: [
      {
        heading: "Why Generic Merch Never Worked for Kerala Artists",
        body: "For years, independent rappers and bands had two options: print a logo on thin promotional blanks or import expensive overseas streetwear with no connection to local sound. AIMWEAR started in Kochi to bridge that gap—pairing 480 GSM brushed cotton and boxy cuts with real Kerala artist stories.",
      },
      {
        heading: "Silhouettes Built for Tropical Heat and Stage Lights",
        body: "Streetwear in Kerala has to balance humid afternoons with air-conditioned clubs and late-night outdoor cyphers. That is why AIMWEAR pairs heavyweight oversized tees and sleeveless hoodies like MURY RISE with structured 480 GSM hoodies like MURY VANCE for touring and night stages.",
      },
      {
        heading: "AURA 2027 and the Next Chapter",
        body: "With AURA (AIMWEAR Underground Rap Awards) 2027 set for Kochi, fashion and music in Kerala are converging into a unified cultural archive—one where every drop documents a real moment in the scene.",
      },
    ],
    faqs: [
      { question: "What defines Kerala hip hop streetwear?", answer: "Heavyweight cotton tees, sleeveless stage hoodies, boxy fits, and graphics rooted in local Malayalam rap storytelling." },
      { question: "Where is AIMWEAR based?", answer: "AIMWEAR is headquartered in Kochi, Kerala, India." },
      { question: "Which artist capsule is live first?", answer: "Alappuzha rapper MURY leads AIMWEAR's live Discovers capsule with MURY VANCE, MURY RISE, and MURY FOSTER." },
      { question: "What is AURA 2027?", answer: "AURA 2027 is the AIMWEAR Underground Rap Awards taking place in Kochi to honor underground hip hop artists." },
    ],
    imageSrc: "/CROWD IMG/HOME CROWD.jpg",
    imageAlt: "Kerala hip hop crowd and streetwear culture at live show in Kochi",
  },
  {
    slug: "how-to-launch-artist-merch",
    title: "How to Launch Official Artist Merch Without Holding Unsold Stock",
    metaTitle: "How to Launch Artist Merch in India | AIMWEAR",
    metaDescription: "A practical playbook for rappers, DJs, singers and bands in India to launch limited-edition pre-order merch with zero deadstock.",
    category: "Artists & B2B",
    readTime: "5 min read",
    intro: "Merchandise is often an artist's highest-margin connection to fans—yet printing 300 shirts upfront without a release plan leaves boxes sitting under a bed. A pre-order capsule model solves both cash flow and quality.",
    sections: [
      {
        heading: "Treat Every Drop Like an EP Release",
        body: "Tie your apparel to a single, album, or tour moment—just as MURY's capsule connects directly to his Alappuzha origin and stage journey. Fans buy stories and identity, not random graphics.",
      },
      {
        heading: "Invest in Fabric Weight Over High SKU Counts",
        body: "Start with two or three strong silhouettes—such as one 480 GSM oversized hoodie and one 32mm-rib graphic tee—rather than ten mediocre items. When fans feel heavyweight cotton, they wear it weekly and recommend your name.",
      },
      {
        heading: "Use Pre-Order Windows to Build Urgency",
        body: "A timed pre-order window lets you collect real size demand before production, eliminating wasted sizes while keeping the release genuinely limited edition.",
      },
    ],
    faqs: [
      { question: "Why is pre-order better for emerging artists?", answer: "It eliminates upfront deadstock risk and lets you invest in heavier, higher-quality fabrics." },
      { question: "Can AIMWEAR help bands and DJs produce merch?", answer: "Yes, our Kochi studio collaborates with artists across all genres through our custom artist merch program." },
      { question: "How many pieces should a first drop include?", answer: "Focused capsules of 1–3 strong silhouettes perform far better than cluttered catalogs." },
      { question: "How do I apply to collaborate with AIMWEAR?", answer: "Email hello@aimwear.me or visit our custom artist merch page to connect with our Kochi team." },
    ],
    imageSrc: "/MURY/MURY IMG_1.png",
    imageAlt: "Official artist merch capsule launch example MURY x AIMWEAR",
  },
  {
    slug: "how-to-style-oversized-hoodies",
    title: "How to Style 480 GSM Oversized Hoodies for Street and Stage",
    metaTitle: "How to Style Oversized Hoodies | AIMWEAR Guide",
    metaDescription: "Learn how to style heavyweight 480 GSM oversized hoodies and boxy streetwear silhouettes for gigs, studio nights, and daily wear.",
    category: "Style",
    readTime: "4 min read",
    intro: "A great oversized hoodie does the heavy lifting on its own—provided the fabric weight and shoulder geometry are right. Thin fleece collapses around the waist; 480 GSM brushed cotton holds an architectural boxy frame.",
    sections: [
      {
        heading: "Balance Volume With Clean Bottoms",
        body: "Pair a boxy drop-shoulder hoodie like MURY VANCE with relaxed straight-leg denim, cargo trousers, or tailored wide-leg pants so the silhouette flows from shoulder to sneaker.",
      },
      {
        heading: "Layering With Oversized Tees and Sleeveless Cuts",
        body: "In warmer Indian cities like Kochi or Chennai, let an oversized tee peek slightly beneath a cropped or boxy layer, or switch to a sleeveless hoodie over a crisp tee for stage ventilation without losing bulk.",
      },
      {
        heading: "Keep Footwear and Accessories Intentional",
        body: "Monochrome headwear, clean sneakers, and minimal silver hardware keep focus on the puff-ink graphics and tonal embroidery.",
      },
    ],
    faqs: [
      { question: "What GSM is best for an oversized streetwear hoodie?", answer: "450–500 GSM brushed cotton gives the structured drape that defines premium streetwear; AIMWEAR uses 480 GSM." },
      { question: "Should I size up in an AIMWEAR hoodie?", answer: "AIMWEAR hoodies are already cut boxy with dropped shoulders, so your regular size gives an intentional oversized fit." },
      { question: "Can you wear oversized hoodies in Kerala?", answer: "Yes—for evening gigs, studio AC, hill travel, or swap to AIMWEAR sleeveless hoodies during warmer daytime sets." },
      { question: "How do I wash puff-ink hoodies?", answer: "Wash cold inside out and dry in shade to protect the raised print and cotton fleece." },
    ],
    imageSrc: "/MURY-HD/MURY-HD-IMG_2.png",
    imageAlt: "Styling AIMWEAR 480 GSM oversized hoodie MURY VANCE",
  },
  {
    slug: "sleeveless-hoodies-for-stage-performers",
    title: "Why Sleeveless Hoodies Became a Stage Staple for Rappers and Dancers",
    metaTitle: "Sleeveless Hoodies for Stage Performers | AIMWEAR",
    metaDescription: "Discover why heavyweight sleeveless hoodies like MURY RISE give MCs, drummers, and b-boys mobility without sacrificing streetwear presence.",
    category: "Design",
    readTime: "4 min read",
    intro: "Under hot club spotlights in Kochi, Bengaluru, or Mumbai, a full-sleeve heavyweight hoodie can overheat within two songs—yet performers still want the visual armor of a structured hood and boxy torso.",
    sections: [
      {
        heading: "Mobility Meets Silhouette",
        body: "By removing the sleeve while keeping 480 GSM shoulder structure, sleeveless hoodies like MURY RISE let vocalists, drummers, and street dancers move freely without sacrificing presence.",
      },
      {
        heading: "Layering Versatility Across Seasons",
        body: "Wear it solo on humid summer stages or layer it over a heavyweight graphic tee or long-sleeve thermal when traveling to cooler venues.",
      },
      {
        heading: "Built With Concealed Utility Details",
        body: "Structured twill collars, concealed plackets, and tonal chest stitching turn a performance piece into a sharp everyday street garment.",
      },
    ],
    faqs: [
      { question: "What is MURY RISE?", answer: "MURY RISE is AIMWEAR's signature sleeveless hoodie silhouette co-designed around Alappuzha artist MURY." },
      { question: "Are sleeveless hoodies good for humid weather?", answer: "Yes, open armholes provide airflow while retaining a structured hood and boxy streetwear frame." },
      { question: "Can I layer a sleeveless hoodie over a tee?", answer: "Yes, pairing it over an oversized graphic tee is one of the cleanest stage and street looks." },
      { question: "What fabric does AIMWEAR use?", answer: "Heavyweight cotton with reinforced stitching and structured collar construction." },
    ],
    imageSrc: "/MURY-SHD/MURY-SHD-IMG_2.png",
    imageAlt: "AIMWEAR MURY RISE sleeveless hoodie worn for stage performance",
  },
  {
    slug: "malayalam-hip-hop-storytelling-guide",
    title: "Malayalam Hip Hop Storytelling: Voices From Alappuzha to Kochi",
    metaTitle: "Malayalam Hip Hop Storytelling | AIMWEAR",
    metaDescription: "How grassroots Malayalam rap artists like MURY turned local life in Alappuzha and Kochi into Kerala's fastest-growing music movement.",
    category: "Culture",
    readTime: "5 min read",
    intro: "Malayalam hip hop stands out because it refuses to imitate distant accents. From backwater neighborhoods in Alappuzha to studio rooms in Kakkanad, artists write in the cadence of everyday Kerala speech.",
    sections: [
      {
        heading: "From Video Edits to the Microphone",
        body: "MURY's journey—starting as a video editor before taking the risk to pursue rap full-time and releasing 'Dhey Mury' with Radsnow—mirrors hundreds of self-taught creators across Kerala.",
      },
      {
        heading: "Community Cyphers and Collective Support",
        body: "Producers, visual directors, dancers, and apparel designers build together. AIMWEAR exists to document and dress that exact collective spirit.",
      },
      {
        heading: "Putting Underground Rap on Main Stages",
        body: "Initiatives like AURA 2027 in Kochi give underground MCs formal recognition, stage production, and archival visibility.",
      },
    ],
    faqs: [
      { question: "Who produced MURY's track 'Dhey Mury'?", answer: "Radsnow produced 'Dhey Mury', which helped propel MURY across streaming platforms." },
      { question: "Where is MURY from?", answer: "MURY started his musical journey in Alappuzha, Kerala." },
      { question: "How does AIMWEAR support Malayalam rap?", answer: "Through artist-designed merch capsules, visual storytelling on Discovers, and AURA 2027 in Kochi." },
      { question: "Does AIMWEAR only work with rappers?", answer: "No—AIMWEAR supports hip hop, indie, electronic, classical, film music, and band artists." },
    ],
    imageSrc: "/MURY/MURY IMG_3.png",
    imageAlt: "MURY Malayalam hip hop artist storytelling visual by AIMWEAR",
  },
  {
    slug: "480-gsm-cotton-explained",
    title: "480 GSM Cotton Explained: Why Fabric Weight Defines Streetwear",
    metaTitle: "480 GSM Cotton Explained | AIMWEAR Streetwear",
    metaDescription: "Understand what 480 GSM fabric weight means for hoodie structure, durability, print quality, and why AIMWEAR builds around heavyweight cotton.",
    category: "Craft",
    readTime: "4 min read",
    intro: "GSM stands for grams per square meter—the single clearest measure of fabric density. Most mass-market merch hoodies sit between 240 and 300 GSM; AIMWEAR builds flagship fleece at 480 GSM.",
    sections: [
      {
        heading: "Structure That Holds a Boxy Silhouette",
        body: "Heavyweight 480 GSM brushed cotton stands away from the body slightly instead of clinging, creating the clean, sculptural drape seen in editorial streetwear.",
      },
      {
        heading: "Better Canvas for Puff-Ink and Embroidery",
        body: "Dense cotton prevents thick embroidery and raised puff-ink prints from puckering the surrounding fabric after washing.",
      },
      {
        heading: "Built for Years, Not One Tour",
        body: "Combined with twin-needle seams and reinforced shoulder tape, 480 GSM garments age with character instead of losing shape.",
      },
    ],
    faqs: [
      { question: "What does 480 GSM mean?", answer: "480 grams per square meter—a heavyweight fleece standard offering thick structure and durability." },
      { question: "Is 480 GSM heavier than standard hoodies?", answer: "Yes, standard promotional hoodies are typically 260–320 GSM, making 480 GSM noticeably thicker." },
      { question: "Why does AIMWEAR use 32mm rib collars on tees?", answer: "A thick high-density rib collar prevents neckline bacon-necking and frames boxy tees cleanly." },
      { question: "Where are AIMWEAR garments designed?", answer: "All AIMWEAR capsules are designed at AIMWEAR HQ in Kochi, Kerala." },
    ],
    imageSrc: "/MURY-HD/MURY-HD-IMG_3.png",
    imageAlt: "480 GSM heavyweight cotton texture on AIMWEAR hoodie",
  },
  {
    slug: "aura-2027-underground-rap-awards-kochi",
    title: "AURA 2027 in Kochi: What to Know About AIMWEAR Underground Rap Awards",
    metaTitle: "AURA 2027 Kochi | AIMWEAR Underground Rap Awards",
    metaDescription: "Everything announced so far for AURA 2027 (AIMWEAR Underground Rap Awards) in Kochi—honoring Kerala and Indian hip hop pioneers.",
    category: "Events",
    readTime: "4 min read",
    intro: "AURA—the AIMWEAR Underground Rap Awards—is coming to Kochi in 2027 to spotlight the lyricists, beatmakers, and visual storytellers building underground hip hop from the ground up.",
    sections: [
      {
        heading: "Why Underground Rap Deserves Its Own Awards",
        body: "Mainstream charts rarely reflect the energy of local cyphers, DIY music videos, and regional rap scenes. AURA 2027 creates a dedicated cultural stage in Kochi.",
      },
      {
        heading: "Fashion, Sound, and Visual Art Under One Roof",
        body: "True to AIMWEAR's ecosystem, AURA brings together live performances, archival apparel capsules, and creative community networking.",
      },
      {
        heading: "How to Follow AURA 2027 Updates",
        body: "All official announcements, artist lists, and ticket dispatches will be published on aimwear.me/aura-awards, News, and @aimwear_me.",
      },
    ],
    faqs: [
      { question: "What does AURA stand for?", answer: "AURA stands for AIMWEAR Underground Rap Awards." },
      { question: "Where will AURA 2027 take place?", answer: "AURA 2027 is scheduled for Kochi, Kerala." },
      { question: "How can I get AURA 2027 ticket and artist updates?", answer: "Subscribe to the JOIN AIMWEAR newsletter on the homepage or check /aura-awards." },
      { question: "Will there be AURA 2027 merch?", answer: "Yes, limited-edition event and artist capsules are planned alongside the showcase." },
    ],
    imageSrc: "/UPDATES/UPDDATES_1.webp",
    imageAlt: "AURA 2027 AIMWEAR Underground Rap Awards announcement Kochi",
  },
  {
    slug: "custom-band-merch-india-checklist",
    title: "Custom Band Merch Checklist for Indie, Rock and Electronic Acts in India",
    metaTitle: "Custom Band Merch Checklist India | AIMWEAR",
    metaDescription: "A step-by-step checklist for Indian bands, DJs, and indie musicians planning custom tour hoodies, tees, and limited-edition drops.",
    category: "Artists & B2B",
    readTime: "5 min read",
    intro: "Whether you are an indie four-piece playing college festivals or an electronic duo touring clubs, great band merch turns one-night listeners into long-term supporters.",
    sections: [
      {
        heading: "Pick Silhouettes Your Audience Actually Wears",
        body: "Oversized graphic tees with crisp 32mm collars and boxy hoodies outperform fitted promotional tees because fans wear them as everyday streetwear.",
      },
      {
        heading: "Design Around Sound, Not Just a Band Name",
        body: "Incorporate lyric fragments, tour dates, stage visuals, or subtle interior prints so the piece rewards closer inspection.",
      },
      {
        heading: "Partner With a Music-First Apparel Studio",
        body: "AIMWEAR works exclusively with musicians across genres—handling art direction, print specs, and pre-order drop execution from Kochi.",
      },
    ],
    faqs: [
      { question: "Does AIMWEAR make merch for bands outside hip hop?", answer: "Yes, we work with indie, rock, electronic, classical, film music, and live bands." },
      { question: "What garments work best for Indian band tours?", answer: "Oversized graphic tees, sleeveless stage hoodies, structured caps, and 480 GSM hoodies for evening/winter dates." },
      { question: "How do pre-orders help touring bands?", answer: "Fans can reserve limited pieces online before or after shows without the band carrying excess boxes." },
      { question: "How can bands contact AIMWEAR?", answer: "Reach out to hello@aimwear.me or visit /custom-artist-merch/kochi." },
    ],
    imageSrc: "/CROWD IMG/IMG_CROWD (6).jpg",
    imageAlt: "Live band performing on stage with custom AIMWEAR merch",
  },
  {
    slug: "pre-order-streetwear-drops-explained",
    title: "How Pre-Order Streetwear Drops Work at AIMWEAR",
    metaTitle: "Pre-Order Streetwear Drops Explained | AIMWEAR",
    metaDescription: "Learn how AIMWEAR's limited-edition pre-order model protects fabric quality, eliminates waste, and backs independent musicians.",
    category: "Shopping",
    readTime: "4 min read",
    intro: "Fast fashion prints thousands of garments and discounts whatever fails to sell. AIMWEAR takes the opposite path: limited artist capsules opened for pre-order so every piece is crafted for someone who truly wants it.",
    sections: [
      {
        heading: "Step 1: Preview the Capsule on Discovers",
        body: "Each drop begins with an editorial showcase—like our live MURY VANCE, MURY RISE, and MURY FOSTER designs—showing fabric details, fit, and the artist's story.",
      },
      {
        heading: "Step 2: Reserve During the Open Drop Window",
        body: "Newsletter subscribers and community members receive early access when pre-orders open, ensuring fair access to limited runs.",
      },
      {
        heading: "Step 3: Small-Batch Production & Dispatch",
        body: "Garments are produced to our 480 GSM and soft-hand print standards and dispatched across Kerala and India.",
      },
    ],
    faqs: [
      { question: "Why are AIMWEAR drops limited edition?", answer: "Limited runs keep each artist collaboration special and prevent wasteful overproduction." },
      { question: "How do I get early access to pre-orders?", answer: "Join the AIMWEAR email list on the homepage for first notice on every drop." },
      { question: "Does AIMWEAR ship outside Kerala?", answer: "Yes, AIMWEAR drops ship across all Indian states and union territories." },
      { question: "Where can I see current drop designs?", answer: "Visit the Discovers page at aimwear.me/discovers." },
    ],
    imageSrc: "/UPDATES/UPDDATES_2.webp",
    imageAlt: "AIMWEAR limited edition pre-order streetwear drops",
  },
  {
    slug: "screenprinting-vs-puff-ink-vs-embroidery",
    title: "Water-Based Screenprint vs Puff Ink vs Embroidery on Streetwear",
    metaTitle: "Screenprint vs Puff Ink vs Embroidery | AIMWEAR",
    metaDescription: "Compare soft-hand water-based screenprinting, raised puff ink, and tonal embroidery used across AIMWEAR artist merch capsules.",
    category: "Craft",
    readTime: "4 min read",
    intro: "The way artwork sits on cotton changes how a garment feels on skin and looks under stage lighting. At AIMWEAR, we choose decoration techniques based on fabric weight and graphic intent.",
    sections: [
      {
        heading: "Water-Based Soft-Hand Screenprint",
        body: "Ideal for oversized tees like MURY FOSTER, water-based ink sinks into the fibers rather than sitting like plastic—keeping the tee breathable in Kerala heat.",
      },
      {
        heading: "Raised Puff Ink",
        body: "Used on heavyweight 480 GSM hoodies like MURY VANCE, puff ink expands slightly when cured to create tactile, dimensional typography.",
      },
      {
        heading: "High-Build Tonal Embroidery",
        body: "Small AIMWEAR marks on the chest, sleeve, and hem add subtle permanence—something discovered up close rather than shouted from across the street.",
      },
    ],
    faqs: [
      { question: "Does water-based screenprint crack?", answer: "Because it bonds into the cotton fibers, soft-hand water-based print resists cracking far better than thick plastisol." },
      { question: "What is puff ink?", answer: "A specialty screenprinting ink that rises slightly during curing for a textured 3D finish." },
      { question: "Where does AIMWEAR place embroidery?", answer: "Subtle signature marks appear on chests, sleeves, hems, and headwear." },
      { question: "Are all three techniques used in the MURY drop?", answer: "Yes—our Discovers showcase highlights puff-ink prints, soft-hand tees, and tonal stitching." },
    ],
    imageSrc: "/MURY-TS/MURY-TS-IMG_2.png",
    imageAlt: "Soft-hand screenprint and embroidery detail on AIMWEAR garment",
  },
];
