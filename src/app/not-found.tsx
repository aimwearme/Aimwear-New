import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found | AIMWEAR",
  description: "The requested AIMWEAR page could not be found. Explore our live MURY drop, streetwear categories, and Kochi hip hop guides.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] w-full flex-col items-center justify-center bg-white px-6 py-32 text-center text-black">
      <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-black/60 mb-3">
        404 · ARCHIVE ROUTE NOT FOUND
      </span>
      <h1 className="font-display text-[clamp(1.75rem,4vw,3rem)] uppercase tracking-[0.04em] text-black mb-5">
        404 — Page Not Found
      </h1>
      <p className="max-w-md font-sans text-xs sm:text-sm leading-relaxed text-black/75 mb-8">
        This page does not exist or has moved. Explore the live MURY drop, browse artist-designed
        hoodies and tees, or return to the AIMWEAR homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center border border-black bg-black px-7 font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-black"
        >
          Back to Home
        </Link>
        <Link
          href="/discovers"
          className="inline-flex h-11 items-center justify-center border border-black bg-white px-7 font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-black transition-colors hover:bg-black hover:text-white"
        >
          Discover MURY Drop
        </Link>
        <Link
          href="/shop/hoodies"
          className="inline-flex h-11 items-center justify-center border border-black/30 bg-white px-7 font-sans text-[12px] font-semibold uppercase tracking-[0.15em] text-black transition-colors hover:border-black"
        >
          Explore Hoodies
        </Link>
      </div>
    </section>
  );
}
