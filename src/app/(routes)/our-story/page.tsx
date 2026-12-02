import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/our-story",
  title: "Our Story — Born in Kochi, Kerala | AIMWEAR",
  description:
    "How AIMWEAR started in Kochi, Kerala to give hip hop, indie, electronic, classical and band artists streetwear as strong as their music.",
  keywords: ["AIMWEAR story", "Kochi streetwear brand", "Kerala hip hop clothing"],
});

export default function OurStoryPage() {
  return (
    <ComingSoon
      pageKey="ourStory"
      heading="Our Story — Born in Kochi, Kerala"
      subtitle="Built to give Kerala's musicians and underground artists streetwear crafted with the same discipline as their sound."
      links={[
        { label: "Hip Hop Fashion in Kerala", href: "/guides/hip-hop-fashion-in-kerala" },
        { label: "Custom Artist Merch", href: "/custom-artist-merch/kochi" },
        { label: "MURY Drop Showcase", href: "/discovers" },
      ]}
    />
  );
}
