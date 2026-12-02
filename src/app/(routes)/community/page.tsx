import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/community",
  title: "Community — Creator Network & Cyphers | AIMWEAR",
  description:
    "Connect with AIMWEAR's creator network, cyphers, podcasts (@aimwear_podcast), and collective archives across Kerala and India.",
  keywords: ["AIMWEAR community", "Kerala hip hop community", "aimwear_hub", "aimwear_podcast"],
});

export default function CommunityPage() {
  return (
    <ComingSoon
      pageKey="community"
      heading="AIMWEAR Community & Creator Network"
      subtitle="Collective cyphers, dialogues, and @aimwear_podcast dispatches across Kerala and India."
      links={[
        { label: "Hip Hop Fashion in Kerala", href: "/guides/hip-hop-fashion-in-kerala" },
        { label: "Collaborate With Us", href: "/custom-artist-merch/kochi" },
      ]}
    />
  );
}
