import type { Metadata } from "next";
import { DiscoversShowcase } from "@/components/discovers/DiscoversShowcase";

export const metadata: Metadata = {
  title: "Discovers — Clothing Showcase",
  description:
    "An immersive scroll-driven showcase of the AIMWEAR collection — from morning studio light to the late-night stage.",
};

export default function DiscoversPage() {
  return <DiscoversShowcase />;
}
