"use client";

import React, { useRef, useState } from "react";
import { HOME_CONTENT } from "@/content/home";
import { useNewsletterReveal } from "@/hooks/use-newsletter-reveal";
import { useParallax } from "@/hooks/use-parallax";

/**
 * Full-bleed newsletter subscription banner with parallax drift backdrop.
 * Content and form positioned at center-left with generous breathing room.
 */
export function NewsletterSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useNewsletterReveal({ containerRef });
  useParallax({ targetRef: bgRef, speed: 0.85, offset: 40 });

  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbx-O8aHOythNCEakuHiBL3x13qbkJAxPP_9oa1chOIiHpACz-u73S6FAQoYqN5TwLob-Q/exec";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {
      // no-cors always throws — submission still lands in Sheet
    }
    setIsSubmitted(true);
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[85vh] w-full overflow-hidden bg-neutral-900 text-white flex items-center px-8 sm:px-16 md:px-24 lg:px-36 xl:px-44 py-32"
    >
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-20 -bottom-20 z-0 bg-neutral-950"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/UPDATES/UPDDATES_2.webp"
          alt="Artists joining AIMWEAR"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Center-Left Overlay Content */}
      <div className="newsletter-content relative z-10 w-full max-w-xl flex flex-col space-y-6">
        <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] uppercase leading-tight tracking-[0.02em]">
          {HOME_CONTENT.newsletter.heading}
        </h2>
        <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed max-w-md">
          {HOME_CONTENT.newsletter.body}
        </p>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="pt-6 flex items-center border-b border-white/40 pb-3 max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={HOME_CONTENT.newsletter.placeholder}
              required
              className="w-full bg-transparent text-xs text-white placeholder-neutral-400 uppercase tracking-widest focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 text-[12px] uppercase font-semibold tracking-[0.15em] text-white hover:text-neutral-300 transition-colors ml-4 whitespace-nowrap"
            >
              {HOME_CONTENT.newsletter.submitText}
            </button>
          </form>
        ) : (
          <div className="pt-4 text-xs font-mono tracking-widest text-emerald-400">
            [DISPATCH SUBSCRIPTION CONFIRMED]
          </div>
        )}
      </div>
    </section>
  );
}
