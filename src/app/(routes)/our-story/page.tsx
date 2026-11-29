import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Born in Kerala, built for artists, and made to move culture forward.",
};

export default function OurStoryPage() {
  return <ComingSoon pageKey="ourStory" />;
}
