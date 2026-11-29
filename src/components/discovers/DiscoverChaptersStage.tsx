"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { DISCOVER_CONTENT } from "@/constants/discoverContent";
import { ScrubbedVideoLayer } from "@/components/discovers/ScrubbedVideoLayer";
import { ChapterTitleCard } from "@/components/discovers/ChapterTitleCard";
import { EveningBlocksPanel } from "@/components/discovers/EveningBlocksPanel";
import { DialHud } from "@/components/discovers/DialHud";

/**
 * Preserved EVENING Chapter Stage:
 * Black intro ("Mury - Alappuzha's voice for Kerala's underground.") ->
 * full-bleed YouTube background stage + right white panel (I-IV blocks) ->
 * clock HUD (240° -> 360°) -> smooth transition into the closing DomeGallery CTA.
 */
export function DiscoverChaptersStage() {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const eveningCardRef = useRef<HTMLDivElement>(null);
  const eveningVideoWrapRef = useRef<HTMLDivElement>(null);
  const eveningIframeRef = useRef<HTMLIFrameElement>(null);
  const eveningPanelRef = useRef<HTMLDivElement>(null);
  const eveningTrackRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);
  const [hudVisible, setHudVisible] = useState(false);
  const [eveningEntered, setEveningEntered] = useState(false);
  const clockAngleRef = useRef(240);
  const [isMuted, setIsMuted] = useState(true);

  const targetVolumeRef = useRef(0);
  const smoothVolumeRef = useRef(0);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (!visible) {
          targetVolumeRef.current = 0;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smoothed YouTube ambient volume envelope (0 -> 40 -> 0) when unmuted
  useEffect(() => {
    if (!inView || isMuted || prefersReducedMotion) return;

    let rafId = 0;
    let lastSent = -1;
    const tick = () => {
      smoothVolumeRef.current +=
        (targetVolumeRef.current - smoothVolumeRef.current) * 0.1;

      const volInt = Math.max(0, Math.min(40, Math.round(smoothVolumeRef.current * 100)));
      if (volInt !== lastSent && eveningIframeRef.current?.contentWindow) {
        lastSent = volInt;
        eveningIframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: "command", func: "setVolume", args: [volInt] }),
          "https://www.youtube.com"
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, isMuted, prefersReducedMotion]);

  useGSAP(
    () => {
      if (prefersReducedMotion || !stageRef.current) {
        setEveningEntered(true);
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop (>= 768px): Right white panel (32vw) + centered video
      mm.add("(min-width: 768px)", () => {
        gsap.set(eveningPanelRef.current, { xPercent: 100, yPercent: 0 });
        gsap.set(eveningVideoWrapRef.current, { opacity: 0, scale: 0.92 });

        const getEveningScrollY = () => {
          const track = eveningTrackRef.current;
          const panel = eveningPanelRef.current;
          if (!track || !panel) return -1200;
          return -Math.max(0, track.scrollHeight - panel.clientHeight + 40);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "+=4800",
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onEnter: () => {
              setHudVisible(true);
              setEveningEntered(true);
            },
            onLeave: () => {
              setHudVisible(false);
              targetVolumeRef.current = 0;
            },
            onEnterBack: () => setHudVisible(true),
            onLeaveBack: () => {
              setHudVisible(false);
              targetVolumeRef.current = 0;
            },
            onUpdate: (self) => {
              const p = self.progress;
              const local = Math.min(1, Math.max(0, (p - 0.08) / 0.84));
              clockAngleRef.current = 240 + local * 120;

              if (p < 0.14) {
                targetVolumeRef.current = (p / 0.14) * 0.4;
              } else if (p > 0.86) {
                targetVolumeRef.current = Math.max(0, ((1 - p) / 0.14) * 0.4);
              } else {
                targetVolumeRef.current = 0.4;
              }
            },
          },
        });

        tl.to(eveningCardRef.current, { y: -40, opacity: 0, duration: 0.1 }, 0.04)
          .to(eveningVideoWrapRef.current, { opacity: 1, scale: 1, duration: 0.1 }, 0.04)
          .to(eveningPanelRef.current, { xPercent: 0, duration: 0.12 }, 0.1)
          .to(
            eveningTrackRef.current,
            { y: getEveningScrollY, duration: 0.54, ease: "none" },
            0.28
          )
          .to(eveningPanelRef.current, { xPercent: 100, duration: 0.14 }, 0.84)
          .to(eveningVideoWrapRef.current, { opacity: 0, duration: 0.14 }, 0.84);
      });

      // Mobile (< 768px): Video pinned at top (40vh), white panel full width below (60vh)
      mm.add("(max-width: 767px)", () => {
        gsap.set(eveningPanelRef.current, { xPercent: 0, yPercent: 100 });
        gsap.set(eveningVideoWrapRef.current, { opacity: 0, scale: 0.92 });

        const getMobileScrollY = () => {
          const track = eveningTrackRef.current;
          const panel = eveningPanelRef.current;
          if (!track || !panel) return -900;
          return -Math.max(0, track.scrollHeight - panel.clientHeight + 40);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: "+=3400",
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onEnter: () => setEveningEntered(true),
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.14) {
                targetVolumeRef.current = (p / 0.14) * 0.4;
              } else if (p > 0.86) {
                targetVolumeRef.current = Math.max(0, ((1 - p) / 0.14) * 0.4);
              } else {
                targetVolumeRef.current = 0.4;
              }
            },
          },
        });

        tl.to(eveningCardRef.current, { y: -40, opacity: 0, duration: 0.1 }, 0.04)
          .to(eveningVideoWrapRef.current, { opacity: 1, scale: 1, duration: 0.1 }, 0.04)
          .to(eveningPanelRef.current, { yPercent: 0, duration: 0.12 }, 0.1)
          .to(
            eveningTrackRef.current,
            { y: getMobileScrollY, duration: 0.54, ease: "none" },
            0.28
          )
          .to(eveningPanelRef.current, { yPercent: 100, duration: 0.14 }, 0.84)
          .to(eveningVideoWrapRef.current, { opacity: 0, duration: 0.14 }, 0.84);
      });

      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section ref={outerRef} id="chapter-evening" className="relative w-full bg-black text-white">
      <DialHud
        visible={hudVisible}
        targetAngle={240}
        targetAngleRef={clockAngleRef}
        activeChapter="evening"
        afternoonLabel={DISCOVER_CONTENT.afternoon.hudLabel}
        eveningLabel={DISCOVER_CONTENT.evening.hudLabel}
      />

      <div className="relative w-full">
        <div ref={stageRef} className="relative h-[100dvh] w-full overflow-hidden bg-black">
          <div
            ref={eveningVideoWrapRef}
            className="absolute inset-x-0 top-0 h-[40vh] md:inset-0 md:h-full will-change-transform"
          >
            <ScrubbedVideoLayer
              iframeRef={eveningIframeRef}
              inView={inView}
              isMuted={isMuted}
              onToggleMute={() => setIsMuted((prev) => !prev)}
            />
          </div>

          <ChapterTitleCard
            cardRef={eveningCardRef}
            eyebrow={DISCOVER_CONTENT.evening.eyebrow}
            title={DISCOVER_CONTENT.evening.title}
            scrollPrompt={DISCOVER_CONTENT.evening.scrollPrompt}
            entered={eveningEntered}
          />

          <div
            ref={eveningPanelRef}
            className="absolute right-0 bottom-0 z-30 h-[60vh] w-full bg-white text-black md:top-0 md:h-full md:w-[32vw] will-change-transform"
          >
            <EveningBlocksPanel trackRef={eveningTrackRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
