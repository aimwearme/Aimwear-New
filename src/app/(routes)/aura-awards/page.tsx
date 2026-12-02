import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAuraEventJsonLd } from "@/lib/seo/jsonld";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/aura-awards",
  title: "AURA 2027 Kochi — Underground Rap Awards | AIMWEAR",
  description:
    "AURA (AIMWEAR Underground Rap Awards) 2027 comes to Kochi, Kerala—honoring underground hip hop artists, producers, and street culture.",
  keywords: [
    "AURA 2027 Kochi",
    "AIMWEAR Underground Rap Awards",
    "Kerala hip hop awards",
    "underground rap Kochi",
  ],
  image: "/UPDATES/UPDDATES_1.webp",
});

export default function AuraAwardsPage() {
  return (
    <>
      <JsonLd data={buildAuraEventJsonLd("Kochi", "Kerala")} />
      <ComingSoon
        pageKey="auraAwards"
        heading="AURA 2027 — Kochi Underground Rap Awards"
        subtitle="Honoring underground Malayalam & Indian hip hop artists, producers, and visual pioneers in Kochi, Kerala."
        links={[
          { label: "AURA 2027 Kochi Guide", href: "/guides/aura-2027-underground-rap-awards-kochi" },
          { label: "Kochi Events", href: "/events/kochi" },
          { label: "Explore MURY Drop", href: "/discovers" },
        ]}
      />
    </>
  );
}
