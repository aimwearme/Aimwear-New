export interface GarmentHotspot {
  id: string;
  label: string;
  detail: string;
  /** Base percentage coordinates at frame 0 (3/4 front) */
  xPercent: number;
  yPercent: number;
  /** Horizontal drift in percentage points across the 90-frame rotation */
  driftX: number;
}

export interface EditorialChapter {
  numeral: string;
  eyebrow: string;
  heading: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
  placeholderLabel: string;
}

export interface SpecMetric {
  id: string;
  value: number;
  unit: string;
  imageSrc: string;
  imageAlt: string;
  placeholderLabel: string;
}

export interface RingPiece {
  id: number;
  src: string;
  alt: string;
  href: string;
  rotationDeg: number;
  placeholderLabel: string;
}

export interface GarmentVideoItem {
  id: string;
  name: string;
  videoSrc: string;
  hotspots: readonly GarmentHotspot[];
  chapters: readonly EditorialChapter[];
}

export const DISCOVERS_CONFIG = {
  hero: {
    eyebrow: "THE COLLECTION",
    garments: [
      {
        id: "mury-shd",
        name: "MURY RISE",
        videoSrc: "/MURY_SHD.mp4",
        hotspots: [
          {
            id: "shd-collar",
            label: "STRUCTURED COLLAR",
            detail: "Double-layered twill collar with concealed placket",
            xPercent: 50,
            yPercent: 28,
            driftX: 0,
          },
          {
            id: "shd-pocket",
            label: "UTILITY CHEST",
            detail: "Reinforced tonal stitching across chest panel",
            xPercent: 56,
            yPercent: 42,
            driftX: 0,
          },
          {
            id: "shd-cuff",
            label: "CUFF & HEM",
            detail: "Snap-closure cuff with woven AIMWEAR tab",
            xPercent: 38,
            yPercent: 58,
            driftX: 0,
          },
        ],
        chapters: [
          {
            numeral: "I",
            eyebrow: "LYRIC ONE",
            heading: "BORN OF THE GROUND",
            body: "What use is a kindi to one who sprouted from the soil? The song's first line, drawn out in red, for those who grew without being handed anything.",
            imageSrc: "/MURY-SHD/MURY-SHD-IMG_1.png",
            imageAlt: "First lyric drawn out in red",
            placeholderLabel: "MURY-SHD-IMG_1.png",
          },
          {
            numeral: "II",
            eyebrow: "THE VESSEL",
            heading: "THE KINDI, REMEMBERED",
            body: "The brass water pot that once stood at the doorsteps of old Kerala homes, redrawn as bold red art. Tradition, turned into street language.",
            imageSrc: "/MURY-SHD/MURY-SHD-IMG_2.png",
            imageAlt: "Redrawn kindi brass vessel artwork in bold red",
            placeholderLabel: "MURY-SHD-IMG_2.png",
          },
          {
            numeral: "III",
            eyebrow: "LYRIC TWO",
            heading: "NO WATER, NO WILT",
            body: "The next line answers the first: even unwatered, it won't wither. Set in custom red lettering, dense and loud, made to be felt before it's read.",
            imageSrc: "/MURY-SHD/MURY-SHD-IMG_3.png",
            imageAlt: "Custom red lettering graphic",
            placeholderLabel: "MURY-SHD-IMG_3.png",
          },
          {
            numeral: "IV",
            eyebrow: "THE CLIMB",
            heading: "VINES THAT KEEP RISING",
            body: "Vines wind through the lettering and reach upward, restless and unwatered. The same climb Mury's artists make in hip hop, one rise at a time.",
            imageSrc: "/MURY-SHD/MURY-SHD-IMG_4.png",
            imageAlt: "Rising vines artwork winding through lettering",
            placeholderLabel: "MURY-SHD-IMG_4.png",
          },
          {
            numeral: "V",
            eyebrow: "THE WASH",
            heading: "FADED, NOT FINISHED",
            body: "A worn black wash with red bleeding through like ink into old cloth. It looks lived in from day one, grown from the ground up like the song.",
            imageSrc: "/MURY-SHD/MURY-SHD-IMG_5.png",
            imageAlt: "Worn black wash fabric with red ink bleed",
            placeholderLabel: "MURY-SHD-IMG_5.png",
          },
        ],
      },
      {
        id: "mury-hd",
        name: "MURY VANCE",
        videoSrc: "/MURY_HD.mp4",
        hotspots: [
          {
            id: "hd-chest",
            label: "CHEST PRINT",
            detail: "Raised puff-ink mark on 480 GSM fleece",
            xPercent: 48,
            yPercent: 38,
            driftX: 0,
          },
          {
            id: "hd-sleeve",
            label: "SLEEVE",
            detail: "Dropped shoulder, tonal twin-needle stitch",
            xPercent: 60,
            yPercent: 48,
            driftX: 0,
          },
          {
            id: "hd-hem",
            label: "RIB HEM",
            detail: "Heavyweight 2x2 rib knit with woven label",
            xPercent: 50,
            yPercent: 66,
            driftX: 0,
          },
        ],
        chapters: [
          {
            numeral: "I",
            eyebrow: "FROM THE TRACK",
            heading: "WORDS THAT STAYED",
            body: "A line from Dhey Mury in Malayalam script, set in red. The friend who patted the shoulder, then pushed away, written to be worn.",
            imageSrc: "/MURY-HD/MURY-HD-IMG_3.png",
            imageAlt: "Malayalam script lyric print from Dhey Mury set in red",
            placeholderLabel: "MURY-HD-IMG_3.png",
          },
          {
            numeral: "II",
            eyebrow: "THERMAL PRINT",
            heading: "HEAT LEFT BEHIND",
            body: "A heatmap handprint glows red to blue, the way warmth lingers after a touch. The lyric, seen as heat.",
            imageSrc: "/MURY-HD/MURY-HD-IMG_1.png",
            imageAlt: "Thermal heatmap handprint detail glowing red to blue",
            placeholderLabel: "MURY-HD-IMG_1.png",
          },
          {
            numeral: "III",
            eyebrow: "THE TRACK",
            heading: "NAMED IN FULL",
            body: "DHEY MURY, the title of the song, set in clean English type. One hoodie, one track, no guesswork.",
            imageSrc: "/MURY-HD/MURY-HD-IMG_4.png",
            imageAlt: "DHEY MURY song title set in clean English typography",
            placeholderLabel: "MURY-HD-IMG_4.png",
          },
          {
            numeral: "IV",
            eyebrow: "PRODUCER MARK",
            heading: "SIGNED BY RADSNOWW",
            body: "The producer's logo sits inside the print, crediting the sound behind the song as part of the design.",
            imageSrc: "/MURY-HD/MURY-HD-IMG_2.png",
            imageAlt: "RADSNOWW producer mark integrated inside the print",
            placeholderLabel: "MURY-HD-IMG_2.png",
          },
          {
            numeral: "V",
            eyebrow: "COLLABORATION",
            heading: "MURY × AIMWEAR",
            body: "Built with Mury around a single song. Lyric, image and credit come together in one piece made to be worn out loud.",
            imageSrc: "/MURY-HD/MURY-HD-IMG_5.png",
            imageAlt: "MURY x AIMWEAR collaboration hoodie detail",
            placeholderLabel: "MURY-HD-IMG_5.png",
          },
        ],
      },
      {
        id: "mury-ts",
        name: "MURY FOSTER",
        videoSrc: "/MURY_TS.mp4",
        hotspots: [
          {
            id: "ts-neck",
            label: "MOCK RIB COLLAR",
            detail: "Thick 32mm high-density cotton neck rib",
            xPercent: 50,
            yPercent: 27,
            driftX: 0,
          },
          {
            id: "ts-print",
            label: "FRONT GRAPHIC",
            detail: "Water-based soft-hand screenprint",
            xPercent: 50,
            yPercent: 43,
            driftX: 0,
          },
          {
            id: "ts-sleeve",
            label: "ELBOW SLEEVE",
            detail: "Extended boxy sleeve cut with blind hem",
            xPercent: 62,
            yPercent: 44,
            driftX: 0,
          },
        ],
        chapters: [
          {
            numeral: "I",
            eyebrow: "THE NAME",
            heading: "MURY, IN HIS OWN SCRIPT",
            body: "The artist's name in flowing Malayalam lettering, red on black. It reads like a signature rather than a logo, a name written in the language of the music.",
            imageSrc: "/MURY-TS/MURY-TS-IMG_1.png",
            imageAlt: "MURY name in flowing red Malayalam lettering",
            placeholderLabel: "MURY-TS-IMG_1.png",
          },
          {
            numeral: "II",
            eyebrow: "LYRIC",
            heading: "I AM THE FLYING BIRD",
            body: "\"Njan parakkana kili,\" a line from the song, set in Malayalam script. Not a wish but a statement: already in flight.",
            imageSrc: "/MURY-TS/MURY-TS-IMG_2.png",
            imageAlt: "Njan parakkana kili lyric in Malayalam script",
            placeholderLabel: "MURY-TS-IMG_2.png",
          },
          {
            numeral: "III",
            eyebrow: "THE BIRD",
            heading: "BRIGHT AGAINST THE DARK",
            body: "A fierce red and gold bird, crest raised, wings wide, bursting out of the black. Colour as defiance.",
            imageSrc: "/MURY-TS/MURY-TS-IMG_3.png",
            imageAlt: "Red and gold bird graphic bursting out of black",
            placeholderLabel: "MURY-TS-IMG_3.png",
          },
          {
            numeral: "IV",
            eyebrow: "THE CAGE",
            heading: "WHAT HOLDS THEM BACK",
            body: "The cage stands for the doubt, labels and pressure society places on upcoming artists to make them quit. The fine print around it reads like the rules they were handed.",
            imageSrc: "/MURY-TS/MURY-TS-IMG_4.png",
            imageAlt: "Cage artwork and surrounding fine print rules",
            placeholderLabel: "MURY-TS-IMG_4.png",
          },
          {
            numeral: "V",
            eyebrow: "THE ESCAPE",
            heading: "OUT OF THE CAGE",
            body: "The door is open and the bird is through. An artist rising above every voice that said to stay small, made to be worn as a reminder.",
            imageSrc: "/MURY-TS/MURY-TS-IMG_5.png",
            imageAlt: "Open cage door and bird rising in flight",
            placeholderLabel: "MURY-TS-IMG_5.png",
          },
        ],
      },
    ] as readonly GarmentVideoItem[],
    totalFrames: 90,
    framePathTemplate: "/MURY-HD/MURY-HD-IMG_",
  },

  section1: {
    chapters: [
      {
        numeral: "I",
        eyebrow: "480 GSM COTTON",
        heading: "FABRIC WITH WEIGHT",
        body: "Heavyweight brushed cotton holds its shape and drapes with a quiet weight. Tonal stitching follows every seam, tracing the form as light moves across it.",
        imageSrc: "/MURY-HD/MURY-HD-IMG_1.png",
        imageAlt: "Macro shot of 480 GSM heavyweight brushed cotton fabric",
        placeholderLabel: "MURY-HD-IMG_1.png (3:4)",
      },
      {
        numeral: "II",
        eyebrow: "RELAXED FIT",
        heading: "CUT FOR MOVEMENT",
        body: "A boxy shoulder and a long, relaxed hem leave room to move. The silhouette stays sharp on the street and loose on the dance floor.",
        imageSrc: "/MURY-HD/MURY-HD-IMG_2.png",
        imageAlt: "Relaxed boxy shoulder seam and sleeve construction",
        placeholderLabel: "MURY-HD-IMG_2.png (3:4)",
      },
      {
        numeral: "III",
        eyebrow: "STRAIGHT FALL",
        heading: "THE SHAPE OF SOUND",
        body: "Oversized proportions borrowed from the studio and the cypher. Every panel is cut to fall straight and carry the beat.",
        imageSrc: "/MURY-HD/MURY-HD-IMG_3.png",
        imageAlt: "Oversized garment panel drape and straight fall",
        placeholderLabel: "MURY-HD-IMG_3.png (3:4)",
      },
      {
        numeral: "IV",
        eyebrow: "EMBROIDERY",
        heading: "STITCH BECOMES SIGNATURE",
        body: "Embroidered AIMWEAR marks sit on the chest, sleeve and hem, small enough to be discovered, bold enough to be remembered.",
        imageSrc: "/MURY-SHD/MURY-SHD-IMG_1.png",
        imageAlt: "Close-up of embroidered AIMWEAR signature mark",
        placeholderLabel: "MURY-SHD-IMG_1.png (3:4)",
      },
      {
        numeral: "V",
        eyebrow: "GRAPHICS",
        heading: "DRAWN FROM THE STREET",
        body: "Graffiti lettering and underground posters shaped the graphics, reworked into clean prints that stay sharp wash after wash.",
        imageSrc: "/MURY-SHD/MURY-SHD-IMG_2.png",
        imageAlt: "Underground poster-inspired screenprinted graphic detail",
        placeholderLabel: "MURY-SHD-IMG_2.png (3:4)",
      },
    ] as readonly EditorialChapter[],
    flatlaySrc: "/CROWD IMG/IMG_CROWD (6).jpg",
    flatlayAlt: "Top-down flat-lay of the hero AIMWEAR garment",
    statementLines: ["MADE FOR THE STREET", "TESTED ON THE STAGE"] as const,
    statementBody:
      "Street and stage are not separate disciplines. Every stitch, weight and silhouette is tested under lights and worn through the city.",
    statementDetailSrc: "/MURY-SHD/MURY-SHD-IMG_3.png",
    statementDetailAlt: "Close-up of woven label and metal zipper hardware",
  },

  section2: {
    eyebrow: "12 PM – 4 PM",
    title: "THE AFTERNOON",
    scrollPrompt: "Scroll to explore",
    videoMp4: "/MURY_HD.mp4",
    videoWebm: "/MURY_HD.mp4",
    hudLabel: "THE AFTERNOON",
    specsHeading: "SPECIFICATIONS",
    specs: [
      {
        id: "gsm",
        value: 480,
        unit: "GSM fabric weight",
        imageSrc: "/MURY-SHD/MURY-SHD-IMG_3.png",
        imageAlt: "Heavyweight brushed cotton weave detail",
        placeholderLabel: "MURY-SHD-IMG_3.png (3:4)",
      },
      {
        id: "pieces",
        value: 24,
        unit: "Pieces per drop",
        imageSrc: "/MURY-TS/MURY-TS-IMG_1.png",
        imageAlt: "Numbered limited edition garment tag",
        placeholderLabel: "MURY-TS-IMG_1.png (3:4)",
      },
      {
        id: "cotton",
        value: 100,
        unit: "% cotton",
        imageSrc: "/MURY-TS/MURY-TS-IMG_2.png",
        imageAlt: "Natural cotton fiber texture",
        placeholderLabel: "MURY-TS-IMG_2.png (3:4)",
      },
    ] as readonly SpecMetric[],
  },

  section3: {
    eyebrow: "8 PM – LATE",
    title: "THE EVENING",
    scrollPrompt: "Scroll to explore",
    videoMp4: "/MURY_SHD.mp4",
    videoWebm: "/MURY_SHD.mp4",
    hudLabel: "THE EVENING",
    chapters: [
      {
        numeral: "I",
        eyebrow: "CONSTRUCTION",
        heading: "DETAILS, NOT DECORATION",
        body: "Every drawcord, hem and label is chosen to earn its place. Nothing is added for show, and everything is built to last.",
        imageSrc: "/MURY-TS/MURY-TS-IMG_1.png",
        imageAlt: "Custom drawcord and reinforced hem stitching",
        placeholderLabel: "MURY-TS-IMG_1.png (3:4)",
      },
      {
        numeral: "II",
        eyebrow: "INTERIOR",
        heading: "THE PRINT MOVES INSIDE",
        body: "Inner linings carry a hidden pattern, a private signature for the one who wears it.",
        imageSrc: "/MURY-TS/MURY-TS-IMG_2.png",
        imageAlt: "Hidden interior lining print detail",
        placeholderLabel: "MURY-TS-IMG_2.png (3:4)",
      },
      {
        numeral: "III",
        eyebrow: "HARDWARE",
        heading: "THE FINAL TOUCH",
        body: "Metal zip pulls and woven labels finish each piece with a small, deliberate flourish.",
        imageSrc: "/MURY-HD/MURY-HD-IMG_1.png",
        imageAlt: "Custom metal zip pull and woven neck label",
        placeholderLabel: "MURY-HD-IMG_1.png (3:4)",
      },
    ] as readonly EditorialChapter[],
  },

  section4: {
    eyebrow: "BECOME ONE OF THE FEW",
    headlineLines: [
      "One of 25 pieces in this",
      "drop could be yours.",
      "Shop the collection.",
    ] as const,
    ctaText: "SHOP THE DROP",
    ctaHref: "/shop",
    ringPieces: Array.from({ length: 24 }, (_, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      // Deterministic tilt between -15 and +15 degrees for SSR parity
      const rotationDeg = ((idx * 17 + 5) % 31) - 15;
      // Cycle through available MURY images as placeholders
      const muryFolders = ["MURY-HD", "MURY-SHD", "MURY-TS"];
      const folder = muryFolders[idx % muryFolders.length];
      const imgNum = (idx % 5) + 1;
      const prefix = folder === "MURY-HD" ? "MURY-HD-IMG_" : folder === "MURY-SHD" ? "MURY-SHD-IMG_" : "MURY-TS-IMG_";
      return {
        id: idx + 1,
        src: `/${folder}/${prefix}${imgNum}.png`,
        alt: `AIMWEAR Drop Piece ${num}`,
        href: "/shop",
        rotationDeg,
        placeholderLabel: `${prefix}${imgNum}.png`,
      };
    }) as readonly RingPiece[],
  },
} as const;
