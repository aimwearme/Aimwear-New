import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/art",
  title: "Art & Visual Culture — @aimart | AIMWEAR",
  description:
    "Visual expressions, underground poster graphics, installations, and street art collaborations from AIMWEAR and @aimart in Kochi.",
  keywords: ["AIMWEAR art", "aimart Kochi", "underground hip hop art Kerala"],
});

export default function ArtPage() {
  return (
    <ComingSoon
      pageKey="art"
      heading="AIMART — Visual Culture & Installations"
      subtitle="Poster art, typography, and visual collaborations shaping AIMWEAR's artist capsules."
      links={[
        { label: "Screenprint & Puff Ink Guide", href: "/guides/screenprinting-vs-puff-ink-vs-embroidery" },
        { label: "Live MURY Designs", href: "/discovers" },
      ]}
    />
  );
}
