import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/news",
  title: "Updates, Artist News & Drop Alerts | AIMWEAR",
  description:
    "Latest AIMWEAR dispatches: artist collaborations, pre-order drop openings, and AURA 2027 announcements from Kochi, Kerala.",
  keywords: ["AIMWEAR news", "AIMWEAR updates", "AURA 2027 news", "MURY drop"],
});

export default function NewsPage() {
  return (
    <ComingSoon
      pageKey="news"
      heading="AIMWEAR Updates & Press Dispatches"
      subtitle="Announcements on artist capsules, pre-order drops, and AURA 2027 in Kochi."
      links={[
        { label: "Pre-Order Drops Guide", href: "/guides/pre-order-streetwear-drops-explained" },
        { label: "AURA 2027 Kochi", href: "/aura-awards" },
        { label: "Live MURY Capsule", href: "/discovers" },
      ]}
    />
  );
}
