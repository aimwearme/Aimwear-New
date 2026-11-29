"use client";

import React, { useEffect, useMemo, useRef, useCallback } from "react";
import { useGesture } from "@use-gesture/react";
import "./DomeGallery.css";

export type DomeImageInput =
  | string
  | { src: string; fullSrc?: string; alt?: string; artist?: string; genre?: string };

export interface DomeGalleryProps {
  images?: DomeImageInput[];
  fit?: number;
  fitBasis?: "auto" | "min" | "max" | "width" | "height";
  minRadius?: number;
  maxRadius?: number;
  padFactor?: number;
  overlayBlurColor?: string;
  maxVerticalRotationDeg?: number;
  dragSensitivity?: number;
  enlargeTransitionMs?: number;
  segments?: number;
  dragDampening?: number;
  openedImageWidth?: string;
  openedImageHeight?: string;
  imageBorderRadius?: string;
  openedImageBorderRadius?: string;
  grayscale?: boolean;
  ctaText?: string;
  ctaHref?: string;
}

const DEFAULT_IMAGES: DomeImageInput[] = [
  {
    src: "https://images.unsplash.com/photo-1755331039789-7e5680e26e8f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "MURY",
    artist: "MURY",
    genre: "Malayalam Hip Hop",
  },
  {
    src: "https://images.unsplash.com/photo-1755569309049-98410b94f66d?q=80&w=772&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "RADSNOWW",
    artist: "RADSNOWW",
    genre: "Producer · Trap",
  },
  {
    src: "https://images.unsplash.com/photo-1755497595318-7e5e3523854f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "AURA CYPHER",
    artist: "AURA CYPHER",
    genre: "Underground Rap",
  },
  {
    src: "https://images.unsplash.com/photo-1755353985163-c2a0fe5ac3d8?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "KOCHI SOUND",
    artist: "KOCHI SOUND",
    genre: "Alternative Hip Hop",
  },
  {
    src: "https://images.unsplash.com/photo-1745965976680-d00be7dc0377?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "STAGE ZERO",
    artist: "STAGE ZERO",
    genre: "Electronic · Bass",
  },
  {
    src: "https://images.unsplash.com/photo-1752588975228-21f44630bb3c?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "NIGHT SHIFT",
    artist: "NIGHT SHIFT",
    genre: "Boom Bap · Indie",
  },
  {
    src: "https://pbs.twimg.com/media/Gyla7NnXMAAXSo_?format=jpg&name=large",
    alt: "AIMWEAR COLLECTIVE",
    artist: "AIMWEAR COLLECTIVE",
    genre: "Kerala Rap · Culture",
  },
];

const DEFAULTS = {
  maxVerticalRotationDeg: 5,
  dragSensitivity: 20,
  enlargeTransitionMs: 300,
  segments: 35,
};

const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);
const wrapAngleSigned = (deg: number) => {
  const a = (((deg + 180) % 360) + 360) % 360;
  return a - 180;
};

function buildItems(pool: DomeImageInput[], seg: number) {
  const xCols = Array.from({ length: seg }, (_, i) => -37 + i * 2);
  const evenYs = [-4, -2, 0, 2, 4];
  const oddYs = [-3, -1, 1, 3, 5];

  const coords = xCols.flatMap((x, c) => {
    const ys = c % 2 === 0 ? evenYs : oddYs;
    return ys.map((y) => ({ x, y, sizeX: 2, sizeY: 2 }));
  });

  const totalSlots = coords.length;
  if (pool.length === 0) {
    return coords.map((c) => ({ ...c, src: "", fullSrc: "", alt: "", artist: "", genre: "" }));
  }

  const normalizedImages = pool.map((image) => {
    if (typeof image === "string") {
      return { src: image, fullSrc: image, alt: "", artist: "", genre: "" };
    }
    return {
      src: image.src || "",
      fullSrc: image.fullSrc || image.src || "",
      alt: image.alt || "",
      artist: image.artist || image.alt || "AIMWEAR ARTIST",
      genre: image.genre || "Underground Hip Hop",
    };
  });

  const usedImages = Array.from(
    { length: totalSlots },
    (_, i) => normalizedImages[i % normalizedImages.length]
  );

  for (let i = 1; i < usedImages.length; i++) {
    if (usedImages[i].src === usedImages[i - 1].src) {
      for (let j = i + 1; j < usedImages.length; j++) {
        if (usedImages[j].src !== usedImages[i].src) {
          const tmp = usedImages[i];
          usedImages[i] = usedImages[j];
          usedImages[j] = tmp;
          break;
        }
      }
    }
  }

  return coords.map((c, i) => ({
    ...c,
    src: usedImages[i].src,
    fullSrc: usedImages[i].fullSrc,
    alt: usedImages[i].alt,
    artist: usedImages[i].artist,
    genre: usedImages[i].genre,
  }));
}

export default function DomeGallery({
  images = DEFAULT_IMAGES,
  fit = 0.5,
  fitBasis = "auto",
  minRadius = 600,
  maxRadius = Infinity,
  padFactor = 0.25,
  overlayBlurColor = "#120F17",
  maxVerticalRotationDeg = DEFAULTS.maxVerticalRotationDeg,
  dragSensitivity = DEFAULTS.dragSensitivity,
  enlargeTransitionMs = DEFAULTS.enlargeTransitionMs,
  segments = DEFAULTS.segments,
  dragDampening = 2,
  openedImageWidth = "400px",
  openedImageHeight = "400px",
  imageBorderRadius = "30px",
  openedImageBorderRadius = "30px",
  grayscale = true,
  ctaText = "EXPLORE ARTIST",
  ctaHref = "/artists",
}: DomeGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const focusedElRef = useRef<HTMLElement | null>(null);
  const originalTilePositionRef = useRef<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  const rotationRef = useRef({ x: 0, y: 0 });
  const startRotRef = useRef({ x: 0, y: 0 });
  const startPosRef = useRef<{ x: number; y: number } | null>(null);
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const inertiaRAF = useRef<number | null>(null);
  const openingRef = useRef(false);
  const openStartedAtRef = useRef(0);
  const lastDragEndAt = useRef(0);
  const lastTouchOpenAtRef = useRef(0);
  const preloadedUrlsRef = useRef<Set<string>>(new Set());

  const preloadFullSrc = useCallback((url?: string) => {
    if (!url || preloadedUrlsRef.current.has(url)) return;
    preloadedUrlsRef.current.add(url);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  }, []);

  const scrollLockedRef = useRef(false);
  const lockScroll = useCallback(() => {
    if (scrollLockedRef.current) return;
    scrollLockedRef.current = true;
    document.body.classList.add("dg-scroll-lock");
  }, []);
  const unlockScroll = useCallback(() => {
    if (!scrollLockedRef.current) return;
    if (rootRef.current?.getAttribute("data-enlarging") === "true") return;
    scrollLockedRef.current = false;
    document.body.classList.remove("dg-scroll-lock");
  }, []);

  const items = useMemo(() => buildItems(images, segments), [images, segments]);

  const applyTransform = (xDeg: number, yDeg: number) => {
    const el = sphereRef.current;
    if (el) {
      el.style.transform = `translateZ(calc(var(--radius) * -1)) rotateX(${xDeg}deg) rotateY(${yDeg}deg)`;
    }
  };

  const lockedRadiusRef = useRef<number | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver((entries) => {
      const cr = entries[0].contentRect;
      const w = Math.max(1, cr.width);
      const h = Math.max(1, cr.height);
      const minDim = Math.min(w, h);
      const maxDim = Math.max(w, h);
      const aspect = w / h;
      let basis: number;
      switch (fitBasis) {
        case "min":
          basis = minDim;
          break;
        case "max":
          basis = maxDim;
          break;
        case "width":
          basis = w;
          break;
        case "height":
          basis = h;
          break;
        default:
          basis = aspect >= 1.3 ? w : minDim;
      }
      let radius = basis * fit;
      const heightGuard = h * 1.35;
      radius = Math.min(radius, heightGuard);
      const effectiveMinRadius =
        w < 640 ? Math.min(minRadius, Math.round(w * 1.15)) : minRadius;
      radius = clamp(radius, effectiveMinRadius, maxRadius);
      lockedRadiusRef.current = Math.round(radius);

      const viewerPad = Math.max(8, Math.round(minDim * padFactor));
      root.style.setProperty("--radius", `${lockedRadiusRef.current}px`);
      root.style.setProperty("--viewer-pad", `${viewerPad}px`);
      root.style.setProperty("--overlay-blur-color", overlayBlurColor);
      root.style.setProperty("--tile-radius", imageBorderRadius);
      root.style.setProperty("--enlarge-radius", openedImageBorderRadius);
      root.style.setProperty("--image-filter", grayscale ? "grayscale(1)" : "none");
      applyTransform(rotationRef.current.x, rotationRef.current.y);

      const enlargedOverlay = viewerRef.current?.querySelector(
        ".enlarge"
      ) as HTMLElement | null;
      if (enlargedOverlay && mainRef.current) {
        const mainR = mainRef.current.getBoundingClientRect();
        const maxByHeight = Math.round(((mainR.height - 96) * 3) / 4);
        const maxByWidth = Math.round(mainR.width * 0.86);
        const minCardW = Math.min(240, maxByWidth);
        const targetW = Math.max(minCardW, Math.min(maxByWidth, maxByHeight, 500));
        const targetH = Math.round((targetW * 4) / 3);
        const targetLeft = (mainR.width - targetW) / 2;
        const targetTop = Math.max(16, (mainR.height - (targetH + 56)) / 2);

        enlargedOverlay.style.left = `${targetLeft}px`;
        enlargedOverlay.style.top = `${targetTop}px`;
        enlargedOverlay.style.width = `${targetW}px`;
      }
    });
    ro.observe(root);
    return () => ro.disconnect();
  }, [
    fit,
    fitBasis,
    minRadius,
    maxRadius,
    padFactor,
    overlayBlurColor,
    grayscale,
    imageBorderRadius,
    openedImageBorderRadius,
    openedImageWidth,
    openedImageHeight,
  ]);

  useEffect(() => {
    applyTransform(rotationRef.current.x, rotationRef.current.y);
  }, []);

  const stopInertia = useCallback(() => {
    if (inertiaRAF.current) {
      cancelAnimationFrame(inertiaRAF.current);
      inertiaRAF.current = null;
    }
  }, []);

  const startInertia = useCallback(
    (vx: number, vy: number) => {
      const MAX_V = 1.4;
      let vX = clamp(vx, -MAX_V, MAX_V) * 80;
      let vY = clamp(vy, -MAX_V, MAX_V) * 80;
      let frames = 0;
      const d = clamp(dragDampening ?? 0.6, 0, 1);
      const frictionMul = 0.94 + 0.055 * d;
      const stopThreshold = 0.015 - 0.01 * d;
      const maxFrames = Math.round(90 + 270 * d);
      const step = () => {
        vX *= frictionMul;
        vY *= frictionMul;
        if (Math.abs(vX) < stopThreshold && Math.abs(vY) < stopThreshold) {
          inertiaRAF.current = null;
          return;
        }
        if (++frames > maxFrames) {
          inertiaRAF.current = null;
          return;
        }
        const nextX = clamp(
          rotationRef.current.x - vY / 200,
          -maxVerticalRotationDeg,
          maxVerticalRotationDeg
        );
        const nextY = wrapAngleSigned(rotationRef.current.y + vX / 200);
        rotationRef.current = { x: nextX, y: nextY };
        applyTransform(nextX, nextY);
        inertiaRAF.current = requestAnimationFrame(step);
      };
      stopInertia();
      inertiaRAF.current = requestAnimationFrame(step);
    },
    [dragDampening, maxVerticalRotationDeg, stopInertia]
  );

  useGesture(
    {
      onDragStart: ({ event }) => {
        if (focusedElRef.current) return;
        stopInertia();
        const evt = event as PointerEvent;
        draggingRef.current = true;
        movedRef.current = false;
        startRotRef.current = { ...rotationRef.current };
        startPosRef.current = { x: evt.clientX, y: evt.clientY };
      },
      onDrag: ({ event, last, velocity = [0, 0], direction = [0, 0], movement }) => {
        if (focusedElRef.current || !draggingRef.current || !startPosRef.current) return;
        const evt = event as PointerEvent;
        const dxTotal = evt.clientX - startPosRef.current.x;
        const dyTotal = evt.clientY - startPosRef.current.y;
        if (!movedRef.current) {
          const dist2 = dxTotal * dxTotal + dyTotal * dyTotal;
          if (dist2 > 16) movedRef.current = true;
        }
        const nextX = clamp(
          startRotRef.current.x - dyTotal / dragSensitivity,
          -maxVerticalRotationDeg,
          maxVerticalRotationDeg
        );
        const nextY = wrapAngleSigned(startRotRef.current.y + dxTotal / dragSensitivity);
        if (rotationRef.current.x !== nextX || rotationRef.current.y !== nextY) {
          rotationRef.current = { x: nextX, y: nextY };
          applyTransform(nextX, nextY);
        }
        if (last) {
          draggingRef.current = false;
          const [vMagX, vMagY] = velocity;
          const [dirX, dirY] = direction;
          let vx = vMagX * dirX;
          let vy = vMagY * dirY;
          if (Math.abs(vx) < 0.001 && Math.abs(vy) < 0.001 && Array.isArray(movement)) {
            const [mx, my] = movement;
            vx = clamp((mx / dragSensitivity) * 0.02, -1.2, 1.2);
            vy = clamp((my / dragSensitivity) * 0.02, -1.2, 1.2);
          }
          if (Math.abs(vx) > 0.005 || Math.abs(vy) > 0.005) startInertia(vx, vy);
          if (movedRef.current) lastDragEndAt.current = performance.now();
          movedRef.current = false;
        }
      },
    },
    { target: mainRef, eventOptions: { passive: true } }
  );

  const closeEnlarged = useCallback(() => {
    if (performance.now() - openStartedAtRef.current < 220) return;
    const el = focusedElRef.current;
    if (!el || !rootRef.current) return;
    const parent = el.parentElement;
    if (!parent) return;
    const overlay = viewerRef.current?.querySelector(".enlarge") as HTMLElement | null;
    if (!overlay) return;
    const refDiv = parent.querySelector(".item__image--reference");
    const mainR = mainRef.current?.getBoundingClientRect();
    const tileRect = el.getBoundingClientRect();
    const originalPos =
      tileRect.width > 0 && tileRect.height > 0
        ? tileRect
        : originalTilePositionRef.current;

    if (!originalPos || !mainR) {
      overlay.remove();
      if (refDiv) refDiv.remove();
      parent.style.setProperty("--rot-y-delta", "0deg");
      parent.style.setProperty("--rot-x-delta", "0deg");
      el.style.visibility = "";
      el.style.zIndex = "0";
      focusedElRef.current = null;
      rootRef.current?.removeAttribute("data-enlarging");
      openingRef.current = false;
      scrollLockedRef.current = false;
      document.body.classList.remove("dg-scroll-lock");
      return;
    }

    const overlayRect = overlay.getBoundingClientRect();
    const currentLeft = parseFloat(overlay.style.left || "0");
    const currentTop = parseFloat(overlay.style.top || "0");
    const currentW = overlayRect.width || parseFloat(overlay.style.width || "300");
    const mediaEl = overlay.querySelector(".enlarge-media") as HTMLElement | null;
    const currentH = mediaEl?.getBoundingClientRect().height || (currentW * 4) / 3;

    const tx = originalPos.left - mainR.left - currentLeft;
    const ty = originalPos.top - mainR.top - currentTop;
    const sx = originalPos.width / currentW;
    const sy = originalPos.height / currentH;
    const validSx = isFinite(sx) && sx > 0 ? sx : 0.25;
    const validSy = isFinite(sy) && sy > 0 ? sy : 0.25;

    overlay.style.pointerEvents = "none";
    overlay.style.transition = `transform ${Math.max(200, enlargeTransitionMs)}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${Math.max(160, Math.round(enlargeTransitionMs * 0.75))}ms ease`;
    rootRef.current?.removeAttribute("data-enlarging");

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      overlay.remove();
      originalTilePositionRef.current = null;
      if (refDiv) refDiv.remove();
      parent.style.setProperty("--rot-y-delta", "0deg");
      parent.style.setProperty("--rot-x-delta", "0deg");
      el.style.visibility = "";
      el.style.opacity = "1";
      el.style.zIndex = "0";
      focusedElRef.current = null;
      openingRef.current = false;
      scrollLockedRef.current = false;
      if (!draggingRef.current) {
        document.body.classList.remove("dg-scroll-lock");
      }
    };

    overlay.addEventListener("transitionend", cleanup, { once: true });
    setTimeout(cleanup, 300);

    requestAnimationFrame(() => {
      overlay.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${validSx}, ${validSy})`;
      overlay.style.opacity = "0";
    });
  }, [enlargeTransitionMs]);

  useEffect(() => {
    const scrim = scrimRef.current;
    if (!scrim) return;
    scrim.addEventListener("click", closeEnlarged);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEnlarged();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      scrim.removeEventListener("click", closeEnlarged);
      window.removeEventListener("keydown", onKey);
    };
  }, [closeEnlarged]);

  const openItemFromElement = useCallback(
    (el: HTMLElement) => {
      if (openingRef.current) return;
      openingRef.current = true;
      openStartedAtRef.current = performance.now();
      lockScroll();
      const parent = el.parentElement;
      if (!parent) {
        openingRef.current = false;
        unlockScroll();
        return;
      }
      focusedElRef.current = el;
      el.setAttribute("data-focused", "true");

      // Measure actual visual tile rect on screen so the card pops out from its exact position
      const tileR = el.getBoundingClientRect();
      const mainR = mainRef.current?.getBoundingClientRect();

      if (!mainR || tileR.width <= 0 || tileR.height <= 0 || !viewerRef.current) {
        openingRef.current = false;
        focusedElRef.current = null;
        unlockScroll();
        return;
      }

      // Responsive card sizing for both desktop and mobile viewports (3:4 aspect ratio)
      const maxByHeight = Math.round(((mainR.height - 96) * 3) / 4);
      const maxByWidth = Math.round(mainR.width * 0.86);
      const minCardW = Math.min(240, maxByWidth);
      const targetW = Math.max(minCardW, Math.min(maxByWidth, maxByHeight, 500));
      const targetH = Math.round((targetW * 4) / 3);
      const targetLeft = (mainR.width - targetW) / 2;
      const targetTop = Math.max(16, (mainR.height - (targetH + 56)) / 2);

      originalTilePositionRef.current = {
        left: tileR.left,
        top: tileR.top,
        width: tileR.width,
        height: tileR.height,
      };
      el.style.visibility = "hidden";
      el.style.zIndex = "0";
      const overlay = document.createElement("div");
      overlay.className = "enlarge";
      overlay.style.position = "absolute";
      overlay.style.left = `${targetLeft}px`;
      overlay.style.top = `${targetTop}px`;
      overlay.style.width = `${targetW}px`;
      overlay.style.opacity = "0.85";
      overlay.style.zIndex = "30";
      overlay.style.willChange = "transform, opacity";
      overlay.style.transformOrigin = "top left";
      overlay.style.transition =
        "transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms cubic-bezier(0.22, 1, 0.36, 1)";

      const tileImg = el.querySelector("img");
      const thumbSrc = tileImg?.currentSrc || tileImg?.src || parent.dataset.src || "";
      const rawSrc = parent.dataset.fullSrc || thumbSrc;
      const artistName = parent.dataset.artist || "AIMWEAR ARTIST";
      const artistGenre = parent.dataset.genre || "Underground Hip Hop";

      const mediaWrap = document.createElement("div");
      mediaWrap.className = "enlarge-media";

      // Paint already-decoded thumbnail immediately for zero-lag open, then swap pre-decoded full-res
      const img = document.createElement("img");
      img.decoding = "async";
      img.src = thumbSrc || rawSrc;
      mediaWrap.appendChild(img);

      if (rawSrc && rawSrc !== img.src) {
        const hiRes = new Image();
        hiRes.decoding = "async";
        hiRes.src = rawSrc;
        const swapToHiRes = () => {
          if (overlay.isConnected) {
            img.src = rawSrc;
          }
        };
        if (typeof hiRes.decode === "function") {
          hiRes.decode().then(swapToHiRes).catch(() => {
            hiRes.onload = swapToHiRes;
          });
        } else {
          hiRes.onload = swapToHiRes;
        }
      }

      // Close button for effortless mobile & desktop dismissal
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "enlarge-close";
      closeBtn.setAttribute("aria-label", "Close artist card");
      closeBtn.textContent = "×";
      closeBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        closeEnlarged();
      });
      mediaWrap.appendChild(closeBtn);

      // Bottom-left artist name (Monument Extended) & genre subtitle (Manrope)
      const meta = document.createElement("div");
      meta.className = "enlarge-meta";
      const titleEl = document.createElement("span");
      titleEl.className = "enlarge-artist";
      titleEl.textContent = artistName;
      const genreEl = document.createElement("span");
      genreEl.className = "enlarge-genre";
      genreEl.textContent = artistGenre;
      meta.appendChild(titleEl);
      meta.appendChild(genreEl);
      mediaWrap.appendChild(meta);

      overlay.appendChild(mediaWrap);

      if (ctaText && ctaHref) {
        const cta = document.createElement("a");
        cta.className = "enlarge-cta";
        cta.href = ctaHref;
        cta.textContent = ctaText;
        cta.addEventListener("click", () => {
          document.body.classList.remove("dg-scroll-lock");
        });
        overlay.appendChild(cta);
      }

      viewerRef.current.appendChild(overlay);
      const tx0 = tileR.left - mainR.left - targetLeft;
      const ty0 = tileR.top - mainR.top - targetTop;
      const sx0 = tileR.width / targetW;
      const sy0 = tileR.height / targetH;

      const validSx0 = isFinite(sx0) && sx0 > 0 ? sx0 : 1;
      const validSy0 = isFinite(sy0) && sy0 > 0 ? sy0 : 1;

      overlay.style.transform = `translate3d(${tx0}px, ${ty0}px, 0) scale(${validSx0}, ${validSy0})`;
      void overlay.offsetHeight;

      requestAnimationFrame(() => {
        if (!overlay.parentElement) return;
        overlay.style.opacity = "1";
        overlay.style.transform = "translate3d(0px, 0px, 0) scale(1, 1)";
        rootRef.current?.setAttribute("data-enlarging", "true");
      });
    },
    [lockScroll, unlockScroll, closeEnlarged, ctaText, ctaHref]
  );

  const onTileClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (performance.now() - lastTouchOpenAtRef.current < 450) return;
      if (draggingRef.current) return;
      if (movedRef.current) return;
      if (performance.now() - lastDragEndAt.current < 180) return;
      if (openingRef.current) return;
      openItemFromElement(e.currentTarget);
    },
    [openItemFromElement]
  );

  const onTilePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "touch") return;
      if (draggingRef.current) return;
      if (movedRef.current) return;
      if (performance.now() - lastDragEndAt.current < 180) return;
      if (openingRef.current) return;
      lastTouchOpenAtRef.current = performance.now();
      openItemFromElement(e.currentTarget);
    },
    [openItemFromElement]
  );

  useEffect(() => {
    return () => {
      document.body.classList.remove("dg-scroll-lock");
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="sphere-root"
      style={
        {
          "--segments-x": segments,
          "--segments-y": segments,
          "--overlay-blur-color": overlayBlurColor,
          "--tile-radius": imageBorderRadius,
          "--enlarge-radius": openedImageBorderRadius,
          "--image-filter": grayscale ? "grayscale(1)" : "none",
        } as React.CSSProperties
      }
    >
      <main ref={mainRef} className="sphere-main">
        <div className="stage">
          <div ref={sphereRef} className="sphere">
            {items.map((it, i) => (
              <div
                key={`${it.x},${it.y},${i}`}
                className="item"
                data-src={it.src}
                data-full-src={it.fullSrc}
                data-artist={it.artist}
                data-genre={it.genre}
                data-offset-x={it.x}
                data-offset-y={it.y}
                data-size-x={it.sizeX}
                data-size-y={it.sizeY}
                style={
                  {
                    "--offset-x": it.x,
                    "--offset-y": it.y,
                    "--item-size-x": it.sizeX,
                    "--item-size-y": it.sizeY,
                  } as React.CSSProperties
                }
              >
                <div
                  className="item__image"
                  role="button"
                  tabIndex={0}
                  aria-label={it.alt || "Open image"}
                  onPointerEnter={() => preloadFullSrc(it.fullSrc)}
                  onPointerDown={() => preloadFullSrc(it.fullSrc)}
                  onClick={onTileClick}
                  onPointerUp={onTilePointerUp}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.src} draggable={false} decoding="async" alt={it.alt} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="overlay" />
        <div className="overlay overlay--blur" />
        <div className="edge-fade edge-fade--top" />
        <div className="edge-fade edge-fade--bottom" />

        <div className="viewer" ref={viewerRef}>
          <div ref={scrimRef} className="scrim" />
          <div ref={frameRef} className="frame" />
        </div>
      </main>
    </div>
  );
}
