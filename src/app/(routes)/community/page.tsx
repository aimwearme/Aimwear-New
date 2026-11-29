import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Community",
  description: "Creator network, dialogues, and collective archives.",
};

export default function CommunityPage() {
  return <ComingSoon pageKey="community" />;
}
