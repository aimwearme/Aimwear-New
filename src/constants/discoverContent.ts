export const DROP_SIZE = 25;
export const SOLD_PIECES: readonly number[] = [];
export const SHOP_URL = "/shop";

export const ARTIST_GALLERY_FILES = [
  "AM7U_1.webp",
  "ANOHNYMOUSS_1.webp",
  "BOFFIN BOY_1.webp",
  "CAAKKAAA_1.webp",
  "CEEATRON_1.webp",
  "DKP_1.webp",
  "FARSINSIDHU_1.webp",
  "FIDAL DAS_1.webp",
  "FUNK SWEAT_1.webp",
  "KALI_1.webp",
  "LIL CHAATHAN_1.webp",
  "MURY_1.webp",
  "NOIDSENSI_1.webp",
  "RADSNOW_1.webp",
  "SHAZAY_1.webp",
  "SLAYA MUSIC_1.webp",
  "STIC_1.webp",
  "V.K.D.K.V_1.webp",
] as const;

export const ARTIST_DOME_IMAGES = ARTIST_GALLERY_FILES.map((file) => {
  const artist = file.replace(/_1\.webp$/i, "");
  return {
    src: `/ARTISTS/thumbs/${encodeURIComponent(file)}`,
    fullSrc: `/ARTISTS/${encodeURIComponent(file)}`,
    alt: artist,
    artist,
    genre: "Hip Hop Artist",
  };
});

export const MEDIA_PATHS = {
  heroGarment: "/MURY-HD/MURY-HD-IMG_1.png",
  heroGarmentAlt: null as string | null,
  afternoonMp4: "/MURY_HD.mp4",
  afternoonWebm: "/MURY_HD.mp4",
  afternoonDetails: ["/MURY-SHD/MURY-SHD-IMG_3.png", "/MURY-TS/MURY-TS-IMG_1.png"] as const,
  eveningDetails: [
    `/MURY/${encodeURIComponent("MURY IMG_1.png")}`,
    `/MURY/${encodeURIComponent("MURY IMG_2.png")}`,
    `/MURY/${encodeURIComponent("MURY IMG_3.png")}`,
    `/MURY/${encodeURIComponent("MURY IMG_4.png")}`,
  ] as const,
} as const;

export const MOTION_TOKENS = {
  easeOutExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
  easeInOut: "cubic-bezier(0.76, 0, 0.24, 1)",
  durationMicroMs: 250,
  durationRevealMs: 900,
  durationChapterMs: 1200,
  durationCounterMs: 1400,
  staggerTextMs: 80,
  staggerTileMs: 25,
  scrubLag: 0.8,
} as const;

export interface AfternoonStat {
  id: string;
  value: number;
  label: string;
  imageSrc?: string;
  imageLabel?: string;
  caption?: string;
}

export interface EveningBlock {
  numeral: string;
  label: string;
  heading: string;
  description: string;
  imageSrc: string;
  imageLabel: string;
}

export const DISCOVER_CONTENT = {
  heroGarmentBlock: {
    filename: "hero-garment.webp",
    alt: "AIMWEAR hero garment architectural silhouette",
  },
  afternoon: {
    eyebrow: "12 PM – 4 PM · ON THE STREET",
    title: "THE AFTERNOON",
    scrollPrompt: "SCROLL TO EXPLORE",
    hudLabel: "THE AFTERNOON",
    videoFilename: "afternoon.mp4 / afternoon.webm",
    videoGuidance:
      "Daylight, handheld, fabric close-ups, the piece worn walking through the city.",
    specsHeading: "SPECIFICATIONS",
    stats: [
      {
        id: "gsm",
        value: 480,
        label: "GSM FABRIC WEIGHT",
        imageSrc: MEDIA_PATHS.afternoonDetails[0],
        imageLabel: "detail-06.webp",
        caption: "DOUBLE-NEEDLE HEM",
      },
      {
        id: "drop",
        value: DROP_SIZE,
        label: "PIECES PER DROP",
        imageSrc: MEDIA_PATHS.afternoonDetails[1],
        imageLabel: "detail-07.webp",
        caption: "REINFORCED SHOULDER SEAM",
      },
      {
        id: "cotton",
        value: 100,
        label: "% COTTON",
      },
    ] as readonly AfternoonStat[],
  },
  evening: {
    eyebrow: "",
    title: "Mury - Alappuzha's voice for Kerala's underground.",
    scrollPrompt: "SCROLL TO EXPLORE",
    hudLabel: "MURY",
    videoFilename: "evening.mp4 / evening.webm",
    videoGuidance:
      "Stage lights, an artist performing in the piece, crowd silhouettes.",
    blocks: [
      {
        numeral: "I",
        label: "ORIGIN",
        heading: "STARTED IN ALAPPUZHA",
        description:
          "A film inspired by a Hindi rap artist's life lit the spark. Mury picked up the mic out of pure passion.",
        imageSrc: MEDIA_PATHS.eveningDetails[0],
        imageLabel: "MURY IMG_1.png",
      },
      {
        numeral: "II",
        label: "SOUND",
        heading: "WRITTEN BY HIS OWN HAND",
        description:
          'He writes his own music. "Dhey Mury," produced by Radsnow, became a hit across platforms and keeps finding new listeners.',
        imageSrc: MEDIA_PATHS.eveningDetails[1],
        imageLabel: "MURY IMG_2.png",
      },
      {
        numeral: "III",
        label: "THE RISK",
        heading: "FROM EDITING TO ARTISTRY",
        description:
          "Mury began as a video editor. He took the risk to follow his passion, and the music took over.",
        imageSrc: MEDIA_PATHS.eveningDetails[2],
        imageLabel: "MURY IMG_3.png",
      },
      {
        numeral: "IV",
        label: "STAGE",
        heading: "BUILT FOR THE CULTURE",
        description:
          "Now he performs on stages across the scene, backing Kerala's rap culture and hip hop industry every time he steps up.",
        imageSrc: MEDIA_PATHS.eveningDetails[3],
        imageLabel: "MURY IMG_4.png",
      },
    ] as readonly EveningBlock[],
  },
  closing: {
    eyebrow: "BECOME ONE OF THE FEW",
    mainLine: `${DROP_SIZE} pieces. Each one numbered. Yours is in the ring.`,
    ctaText: "SHOP THE DROP",
    tiles: Array.from({ length: DROP_SIZE }, (_, idx) => {
      const number = idx + 1;
      const padded = String(number).padStart(2, "0");
      // Cycle through available MURY images as ring tile placeholders
      const muryFolders = ["MURY-HD", "MURY-SHD", "MURY-TS"] as const;
      const folder = muryFolders[idx % muryFolders.length];
      const imgNum = (idx % 5) + 1;
      const prefix =
        folder === "MURY-HD"
          ? "MURY-HD-IMG_"
          : folder === "MURY-SHD"
            ? "MURY-SHD-IMG_"
            : "MURY-TS-IMG_";
      return {
        number,
        padded,
        label: `${padded}/${DROP_SIZE}`,
        tooltip: SOLD_PIECES.includes(number)
          ? "SOLD"
          : `No. ${padded} / ${DROP_SIZE}`,
        isSold: SOLD_PIECES.includes(number),
        src: `/${folder}/${prefix}${imgNum}.png`,
        placeholderLabel: `${prefix}${imgNum}.png`,
      };
    }),
  },
} as const;
