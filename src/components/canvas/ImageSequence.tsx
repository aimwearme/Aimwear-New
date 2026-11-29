"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { ImageSequenceProps } from "@/types/sequence";

/**
 * Resolves a frame URL given an index and path pattern.
 */
function resolveFrameUrl(pattern: string | ((idx: number) => string), index: number): string {
  if (typeof pattern === "function") {
    return pattern(index);
  }
  if (pattern.includes("%04d")) {
    return pattern.replace("%04d", String(index + 1).padStart(4, "0"));
  }
  if (pattern.includes("%d")) {
    return pattern.replace("%d", String(index + 1));
  }
  return `${pattern}${index + 1}.webp`;
}

/**
 * Reusable Canvas-Based Image Sequence Player
 * - Preloads sequential frames into memory
 * - High-speed canvas drawImage loop with devicePixelRatio sharpness
 * - Synchronized with GSAP ScrollTrigger scrubbing
 * - Reduced-motion fallback (static poster / zero scrub)
 */
export function ImageSequence({
  framePattern,
  frameCount,
  scrollTriggerTarget,
  preloadStrategy = "eager",
  posterUrl,
  className,
  onLoadProgress,
  onLoaded,
}: ImageSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const [isPreloaded, setIsPreloaded] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Helper to draw a specific frame onto the canvas with 'cover' sizing
  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = framesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    const hRatio = canvasWidth / imgWidth;
    const vRatio = canvasHeight / imgHeight;
    const ratio = Math.max(hRatio, vRatio);

    const centerShiftX = (canvasWidth - imgWidth * ratio) / 2;
    const centerShiftY = (canvasHeight - imgHeight * ratio) / 2;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(
      img,
      0,
      0,
      imgWidth,
      imgHeight,
      centerShiftX,
      centerShiftY,
      imgWidth * ratio,
      imgHeight * ratio
    );
  }, []);

  // Frame Preload Pipeline
  useEffect(() => {
    if (typeof window === "undefined" || frameCount <= 0) return;

    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const handleFrameLoad = () => {
      loadedCount++;
      const progress = Math.min(100, (loadedCount / frameCount) * 100);
      onLoadProgress?.(progress);

      if (loadedCount === 1) {
        renderFrame(0);
      }

      if (loadedCount === frameCount) {
        setIsPreloaded(true);
        onLoaded?.();
      }
    };

    // Preload based on strategy
    for (let i = 0; i < frameCount; i++) {
      const img = new window.Image();
      img.src = resolveFrameUrl(framePattern, i);
      img.onload = handleFrameLoad;
      img.onerror = handleFrameLoad;
      images.push(img);
    }

    framesRef.current = images;

    return () => {
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
      framesRef.current = [];
    };
  }, [frameCount, framePattern, preloadStrategy, onLoadProgress, onLoaded, renderFrame]);

  // Canvas Resize and DPR Handling
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      renderFrame(currentFrameRef.current);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [renderFrame]);

  // GSAP ScrollTrigger Scrubbing
  useEffect(() => {
    if (prefersReducedMotion || !scrollTriggerTarget || frameCount <= 1) {
      return;
    }

    registerGsapPlugins();

    const triggerEl =
      typeof scrollTriggerTarget === "string"
        ? document.querySelector(scrollTriggerTarget)
        : scrollTriggerTarget;

    if (!triggerEl) return;

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const targetFrame = Math.floor(self.progress * (frameCount - 1));
        if (targetFrame !== currentFrameRef.current) {
          currentFrameRef.current = targetFrame;
          renderFrame(targetFrame);
        }
      },
    });

    return () => {
      st.kill();
    };
  }, [frameCount, prefersReducedMotion, renderFrame, scrollTriggerTarget]);

  return (
    <div className={`relative h-full w-full overflow-hidden ${className || ""}`}>
      {posterUrl && !isPreloaded && (
        <Image
          src={posterUrl}
          alt="Sequence poster fallback"
          fill
          unoptimized
          className="object-cover"
        />
      )}
      <canvas ref={canvasRef} className="block h-full w-full object-cover will-change-transform" />
    </div>
  );
}

export default ImageSequence;
