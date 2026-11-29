import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "News",
  description: "Latest dispatches, press announcements, and drop updates.",
};

export default function NewsPage() {
  return <ComingSoon pageKey="news" />;
}
