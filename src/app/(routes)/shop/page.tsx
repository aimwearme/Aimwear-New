import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/shop",
  title: "Shop Artist Streetwear & Limited Drops | AIMWEAR",
  description:
    "Pre-order heavyweight 480 GSM hoodies, sleeveless hoodies, oversized tees and caps from AIMWEAR Kochi. Live MURY designs on Discovers.",
  keywords: ["AIMWEAR shop", "buy hip hop merch India", "oversized hoodies Kochi"],
});

export default function ShopPage() {
  return (
    <ComingSoon
      pageKey="shop"
      heading="Shop Artist Streetwear & Limited Drops"
      subtitle="Full checkout is launching soon. Browse our category previews or explore the live MURY capsule on Discovers."
      links={[
        { label: "Oversized Hoodies", href: "/shop/hoodies" },
        { label: "Sleeveless Hoodies", href: "/shop/sleeveless-hoodies" },
        { label: "Oversized Tees", href: "/shop/oversized-tees" },
        { label: "Live MURY Drop", href: "/discovers" },
      ]}
    />
  );
}
