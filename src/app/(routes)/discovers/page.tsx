import type { Metadata } from "next";
import { DiscoversShowcase } from "@/components/discovers/DiscoversShowcase";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/discovers",
  title: "Discovers — MURY Drop Designs & Streetwear | AIMWEAR",
  description:
    "Explore AIMWEAR's live MURY capsule: MURY VANCE 480 GSM hoodie, MURY RISE sleeveless hoodie, and MURY FOSTER oversized tee designed in Kochi.",
  keywords: [
    "MURY merch",
    "MURY VANCE hoodie",
    "MURY RISE sleeveless hoodie",
    "MURY FOSTER tee",
    "AIMWEAR Discovers",
  ],
  image: "/MURY-HD/MURY-HD-IMG_1.png",
});

export default function DiscoversPage() {
  return <DiscoversShowcase />;
}
