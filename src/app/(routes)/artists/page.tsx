import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Artists",
  description: "Meet the musicians, DJs, and bands who shape the AIMWEAR aesthetic.",
};

export default function ArtistsPage() {
  return <ComingSoon pageKey="artists" />;
}
