import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/steps",
  title: "Steps — Footwear & Movement Culture | AIMWEAR",
  description:
    "Footwear culture, street-dance silhouettes, and movement retrospectives curated by AIMWEAR in Kochi, Kerala.",
  keywords: ["AIMWEAR steps", "streetwear footwear Kerala", "hip hop dance culture Kochi"],
});

export default function StepsPage() {
  return (
    <ComingSoon
      pageKey="steps"
      heading="Steps — Footwear & Movement Culture"
      subtitle="Street-dance, b-boying, and footwear retrospectives from Kerala's underground movement."
      links={[
        { label: "Oversized Hoodie Styling", href: "/guides/how-to-style-oversized-hoodies" },
        { label: "Kochi Hip Hop Merch", href: "/hip-hop-merch-in/kerala/ernakulam/kochi" },
      ]}
    />
  );
}
