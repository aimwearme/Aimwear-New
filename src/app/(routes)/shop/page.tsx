import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Shop",
  description: "Curated apparel drops, artist collaborations, and limited archival releases.",
};

export default function ShopPage() {
  return <ComingSoon pageKey="shop" />;
}
