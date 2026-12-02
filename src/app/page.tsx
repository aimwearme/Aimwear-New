import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components/sections/HeroSection";
import { EditorialSection } from "@/components/sections/EditorialSection";
import { MottoSection } from "@/components/sections/MottoSection";
import { VideoEmbedSection } from "@/components/sections/VideoEmbedSection";
import { HeritageSection } from "@/components/sections/HeritageSection";
import { BoutiqueSection } from "@/components/sections/BoutiqueSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { buildSeoMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildSeoMetadata({
  path: "/",
  title: "AIMWEAR | Hip Hop Merch, Streetwear & Artist Apparel Kochi",
  description:
    "Official artist-designed hip hop merch and streetwear from AIMWEAR, Kochi, Kerala. Pre-order 480 GSM hoodies, sleeveless hoodies & oversized tees.",
  keywords: [
    "hip hop merch",
    "streetwear India",
    "artist merch Kochi",
    "Malayalam hip hop merch",
    "oversized hoodie Kerala",
    "AIMWEAR",
  ],
});

/**
 * Editorial home page composing all cinematic scroll sections in order
 * plus a visible semantic SEO summary block below the hero.
 */
export default function HomePage() {
  return (
    <div className="relative w-full">
      <HeroSection />

      {/* Visible semantic supporting copy under Hero for users & search crawlers */}
      <section
        aria-label="About AIMWEAR Kochi"
        className="w-full bg-white text-black border-b border-black/10 px-[var(--page-padding)] py-10"
      >
        <div className="mx-auto max-w-6xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-3xl">
            <h2 className="font-display text-xs sm:text-sm uppercase tracking-[0.14em] text-black mb-2">
              Kochi Hip Hop Merch &amp; All-Genre Artist Streetwear
            </h2>
            <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-black/75">
              Headquartered in Kochi, Kerala, AIMWEAR crafts limited-edition 480 GSM oversized
              hoodies, sleeveless hoodies, and graphic tees with rappers, DJs, indie, electronic,
              classical, and band artists—from the live MURY drop to AURA 2027 in Kochi.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-[11px] font-sans font-semibold uppercase tracking-[0.14em]">
            <Link
              href="/shop/hoodies"
              className="border border-black/20 px-4 py-2 hover:border-black transition-colors"
            >
              Oversized Hoodies
            </Link>
            <Link
              href="/artist-merch/mury"
              className="border border-black/20 px-4 py-2 hover:border-black transition-colors"
            >
              MURY Merch
            </Link>
            <Link
              href="/hip-hop-merch-in/kerala/ernakulam/kochi"
              className="border border-black/20 px-4 py-2 hover:border-black transition-colors"
            >
              Kochi Streetwear
            </Link>
            <Link
              href="/custom-artist-merch/kochi"
              className="border border-black/20 px-4 py-2 hover:border-black transition-colors"
            >
              Custom Artist Merch
            </Link>
          </div>
        </div>
      </section>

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
