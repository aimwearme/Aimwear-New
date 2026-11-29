/**
 * Types for the Canvas Image Sequence Player
 */

export type PreloadStrategy = "eager" | "progressive" | "on-scroll";

export interface ImageSequenceProps {
  /**
   * Path pattern with printf-style formatting or function returning URL for frame index.
   * Example: `/sequences/hero/frame_%04d.webp`
   */
  framePattern: string | ((index: number) => string);

  /**
   * Total number of frames in the sequence.
   */
  frameCount: number;

  /**
   * CSS selector string or HTMLElement reference to act as the ScrollTrigger trigger container.
   */
  scrollTriggerTarget?: string | HTMLElement;

  /**
   * Strategy for loading sequence frames into memory.
   * - 'eager': Preloads all frames upfront before marking complete.
   * - 'progressive': Preloads initial keyframes first, then streams remaining frames.
   * - 'on-scroll': Loads batches as user approaches scroll trigger point.
   */
  preloadStrategy?: PreloadStrategy;

  /**
   * Aspect ratio of the frames (e.g. 16/9)
   */
  aspectRatio?: number;

  /**
   * Static fallback poster image URL (shown during load or reduced motion)
   */
  posterUrl?: string;

  /**
   * Optional custom class name for the canvas container.
   */
  className?: string;

  /**
   * Callback fired as frames preload with progress percentage (0 - 100).
   */
  onLoadProgress?: (progress: number) => void;

  /**
   * Callback fired when preloading is completed.
   */
  onLoaded?: () => void;
}

