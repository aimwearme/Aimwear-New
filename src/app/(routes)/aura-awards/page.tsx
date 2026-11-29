import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "AURA Awards",
  description: "Honoring cultural pioneers and creative distinction in underground hip hop.",
};

export default function AuraAwardsPage() {
  return <ComingSoon pageKey="auraAwards" />;
}
