import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/artists",
  title: "Artists & Collaborators — Malayalam Hip Hop | AIMWEAR",
  description:
    "Meet the rappers, DJs, producers, indie, classical, and band artists shaping AIMWEAR's streetwear drops from Kochi, Kerala.",
  keywords: ["AIMWEAR artists", "MURY rapper", "Radsnow producer", "Kerala hip hop artists"],
});

export default function ArtistsPage() {
  return (
    <ComingSoon
      pageKey="artists"
      heading="Artists & Collaborators — AIMWEAR Roster"
      subtitle="Featuring MURY, Radsnow, and underground voices across hip hop, indie, electronic, classical, and live bands."
      links={[
        { label: "MURY Official Merch", href: "/artist-merch/mury" },
        { label: "Radsnow Profile", href: "/artist-merch/radsnow" },
        { label: "Custom Artist Merch", href: "/custom-artist-merch/kochi" },
      ]}
    />
  );
}
