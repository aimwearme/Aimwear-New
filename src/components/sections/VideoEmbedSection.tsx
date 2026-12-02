"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const YOUTUBE_EMBED_SRC =
  "https://www.youtube.com/embed/sXg9wxxFcgk?si=qw906MMw0h9CT0yj&autoplay=1&mute=1&loop=1&playlist=sXg9wxxFcgk&controls=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1";

/**
 * Full-bleed YouTube embed background video presentation on the home page
 * with scroll-activated playback and bottom-left speaker mute/unmute toggle.
 */
export function VideoEmbedSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [inView, setInView] = useState(false);
  const [shouldLoadEmbed, setShouldLoadEmbed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const postCommand = useCallback((func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "https://www.youtube.com"
    );
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (visible) {
          setShouldLoadEmbed(true);
          postCommand("playVideo");
        } else {
          postCommand("pauseVideo");
        }
      },
      { rootMargin: "200px 0px", threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [postCommand]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    if (nextMuted) {
      postCommand("mute");
    } else {
      postCommand("unMute");
      postCommand("setVolume", [40]);
      if (inView) postCommand("playVideo");
    }
    setIsMuted(nextMuted);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black text-white py-20 px-[var(--page-padding)]"
    >
      <div className="relative mx-auto w-full max-w-6xl aspect-[16/9] bg-black border border-neutral-800 overflow-hidden">
        {/* Background YouTube Embed (lazy-mounted on scroll for Core Web Vitals) */}
        {shouldLoadEmbed ? (
          <iframe
            ref={iframeRef}
            src={YOUTUBE_EMBED_SRC}
            title="AIMWEAR live underground music showcase video"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="pointer-events-none absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div className="absolute inset-0 bg-neutral-950" aria-hidden="true" />
        )}

        {/* Subtle Dark Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/15"
        />

        {/* Bottom-left Speaker Toggle */}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
          aria-pressed={!isMuted}
          className="absolute bottom-4 left-4 z-10 flex h-9 w-9 items-center justify-center border border-white/30 bg-black/60 text-white/90 backdrop-blur-xs transition-colors duration-200 hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {isMuted ? (
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}

