import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/events",
  title: "Hip Hop Events & AURA 2027 Showcases | AIMWEAR",
  description:
    "Discover upcoming AIMWEAR live showcases, cyphers, and AURA 2027 Underground Rap Awards dispatches across Kochi and India.",
  keywords: ["AIMWEAR events", "AURA 2027 Kochi", "Kochi hip hop events"],
});

export default function EventsPage() {
  return (
    <ComingSoon
      pageKey="events"
      heading="Live Showcases & AURA 2027 Events"
      subtitle="Dispatches for cyphers, festival pop-ups, and AURA 2027 in Kochi, Kerala."
      links={[
        { label: "AURA 2027 Kochi", href: "/events/kochi" },
        { label: "Bengaluru Collective", href: "/events/bengaluru" },
        { label: "AURA Awards Hub", href: "/aura-awards" },
      ]}
    />
  );
}
