export interface CollageImage {
  src: string;
  alt: string;
}

export interface ComingSoonPageConfig {
  brandTitle: string;
  location: string;
  category: string;
  images: readonly [CollageImage, CollageImage];
}

export const COMING_SOON_CONFIGS: Record<string, ComingSoonPageConfig> = {
  shop: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Limited Drops & Archive",
    images: [
      {
        src: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=600&auto=format&fit=crop&q=80",
        alt: "AIMWEAR Streetwear Collection Drop",
      },
      {
        src: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80",
        alt: "Limited Edition Footwear and Apparel",
      },
    ],
  },
  art: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Visual Expressions & Installations",
    images: [
      {
        src: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80",
        alt: "Kerala Hip Hop Visual Art Canvas",
      },
      {
        src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&auto=format&fit=crop&q=80",
        alt: "Graphic Screenprint and Artwork Archive",
      },
    ],
  },
  auraAwards: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Underground Rap Awards 2027",
    images: [
      {
        src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80",
        alt: "AURA Underground Rap Stage Kochi",
      },
      {
        src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80",
        alt: "Live Music Honors and Creative Distinction",
      },
    ],
  },
  community: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Artist Collective & Network",
    images: [
      {
        src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&auto=format&fit=crop&q=80",
        alt: "AIMWEAR Artist Community and Dialogues",
      },
      {
        src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",
        alt: "Underground Sound and Culture Gathering",
      },
    ],
  },
  steps: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Footwear Culture & Retrospectives",
    images: [
      {
        src: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80",
        alt: "Footwear Archive and Sneaker Retrospective",
      },
      {
        src: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80",
        alt: "Streetwear Steps and Movement Culture",
      },
    ],
  },
  discovers: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Emerging Artists & Soundscapes",
    images: [
      {
        src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
        alt: "Studio Soundscapes and Vinyl Production",
      },
      {
        src: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&auto=format&fit=crop&q=80",
        alt: "Audio Engineering and Underground Production",
      },
    ],
  },
  artists: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Artist Roster & Collaborators",
    images: [
      {
        src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80",
        alt: "Kerala Hip Hop Artists and Musicians",
      },
      {
        src: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=600&auto=format&fit=crop&q=80",
        alt: "Artist Stage Wear and Collaboration Archive",
      },
    ],
  },
  events: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Live Showcases & Tour Dates",
    images: [
      {
        src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80",
        alt: "Live Concert and Underground Festival",
      },
      {
        src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",
        alt: "Kerala Music Scene and Stage Performances",
      },
    ],
  },
  ourStory: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Origin & Archival Heritage",
    images: [
      {
        src: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&auto=format&fit=crop&q=80",
        alt: "Born in Kerala Heritage and Streets",
      },
      {
        src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&auto=format&fit=crop&q=80",
        alt: "Archival Fashion Design Documentation",
      },
    ],
  },
  news: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Dispatches & Editorial Updates",
    images: [
      {
        src: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&auto=format&fit=crop&q=80",
        alt: "AIMWEAR Press Dispatches and News",
      },
      {
        src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
        alt: "Sound and Culture Announcement Updates",
      },
    ],
  },
  default: {
    brandTitle: "AIMWEAR",
    location: "Kochi, Kerala",
    category: "Ecosystem Archive & Drops",
    images: [
      {
        src: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=600&auto=format&fit=crop&q=80",
        alt: "AIMWEAR Curated Apparel",
      },
      {
        src: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
        alt: "Underground Culture and Sound",
      },
    ],
  },
};
