import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = {
  title: "Art",
  description: "Visual expressions, gallery installations, and digital canvas exhibitions.",
};

export default function ArtPage() {
  return <ComingSoon pageKey="art" />;
}
