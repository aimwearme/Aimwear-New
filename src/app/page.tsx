import { HeroSection } from "@/components/sections/HeroSection";
import { EditorialSection } from "@/components/sections/EditorialSection";
import { MottoSection } from "@/components/sections/MottoSection";
import { VideoEmbedSection } from "@/components/sections/VideoEmbedSection";
import { HeritageSection } from "@/components/sections/HeritageSection";
import { BoutiqueSection } from "@/components/sections/BoutiqueSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";

/**
 * Editorial home page composing all 8 cinematic scroll sections in order.
 * Server component rendering client-side interactive sections.
 */
export default function HomePage() {
  return (
    <div className="relative w-full">
      <HeroSection />
      <EditorialSection />
      <MottoSection />
      <VideoEmbedSection />
      <HeritageSection />
      <BoutiqueSection />
      <NewsSection />
      <NewsletterSection />
    </div>
  );
}
