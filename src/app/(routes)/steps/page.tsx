import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Steps",
  description: "Footwear culture, historical retrospectives, and motion silhouettes.",
};

export default function StepsPage() {
  return <ComingSoon pageKey="steps" />;
}
