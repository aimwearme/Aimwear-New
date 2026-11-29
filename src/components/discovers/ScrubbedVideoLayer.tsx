"use client";

import React, { useEffect, useCallback } from "react";

const YOUTUBE_EMBED_SRC =
  "https://www.youtube.com/embed/gplyYUDQVW4?si=f2Hx9GhWlivexrci&start=2&autoplay=1&mute=1&loop=1&playlist=gplyYUDQVW4&controls=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1";

interface ScrubbedVideoLayerProps {
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  inView: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
}

/**
 * Full-bleed YouTube embed background stage for Dhey Mury,
 * with JS API postMessage control for scroll-activated play/pause and speaker mute/unmute.
 */
export function ScrubbedVideoLayer({
  iframeRef,
  inView,
  isMuted,
  onToggleMute,
}: ScrubbedVideoLayerProps) {
  const postCommand = useCallback(
    (func: string, args: unknown[] = []) => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      win.postMessage(
        JSON.stringify({ event: "command", func, args }),
        "https://www.youtube.com"
      );
    },
    [iframeRef]
  );

  // Start playback only when scrolled into view; pause when off-screen
  useEffect(() => {
    if (inView) {
      postCommand("playVideo");
    } else {
      postCommand("pauseVideo");
    }
  }, [inView, postCommand]);

  // Sync mute state cleanly without interrupting playback
  useEffect(() => {
    if (isMuted) {
      postCommand("mute");
    } else {
      postCommand("unMute");
      postCommand("setVolume", [40]);
      if (inView) postCommand("playVideo");
    }
  }, [isMuted, inView, postCommand]);

  const handleSpeakerClick = () => {
    const nextMuted = !isMuted;
    if (nextMuted) {
      postCommand("mute");
    } else {
      postCommand("unMute");
      postCommand("setVolume", [40]);
      postCommand("playVideo");
    }
    onToggleMute();
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black">
      {/* Full-bleed responsive YouTube embed scaled to cover 16:9 without letterbox bars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <iframe
          ref={iframeRef}
          src={YOUTUBE_EMBED_SRC}
          title="Dhey Mury — MURY | RADSNOW"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute top-1/2 left-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
        />
      </div>

      {/* Subtle dark vignette for HUD / panel contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/25"
      />

      {/* Bottom-left Speaker Toggle + YouTube Link */}
      <div className="pointer-events-auto absolute bottom-14 left-6 z-40 flex items-center gap-3 md:bottom-16 md:left-7">
        <button
          type="button"
          onClick={handleSpeakerClick}
          aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
          aria-pressed={!isMuted}
          className="flex h-9 w-9 items-center justify-center border border-white/30 bg-black/60 text-white/90 backdrop-blur-xs transition-colors duration-200 hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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

        <a
          href="https://youtube.com/playlist?list=RDgplyYUDQVW4&playnext=1&si=JQISdixwYgiDs9m7"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-[10px] uppercase tracking-[0.14em] text-white/75 underline underline-offset-4 transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
        >
          Watch this video on YouTube
        </a>
      </div>
    </div>
  );
}
