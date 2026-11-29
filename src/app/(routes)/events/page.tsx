import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Events",
  description: "Announcements, dates, and festival showcases across Kerala and beyond.",
};

export default function EventsPage() {
  return <ComingSoon pageKey="events" />;
}
