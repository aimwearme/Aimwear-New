import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let isRegistered = false;

/**
 * Registers GSAP plugins once on the client side.
 * Guards against SSR errors and redundant multi-registrations in development HMR.
 */
export function registerGsapPlugins(): void {
  if (typeof window === "undefined" || isRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, useGSAP);
  isRegistered = true;
}

// Auto-register immediately on client bundle load
if (typeof window !== "undefined") {
  registerGsapPlugins();
}

export { gsap, ScrollTrigger, useGSAP };

