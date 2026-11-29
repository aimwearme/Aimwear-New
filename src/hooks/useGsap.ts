"use client";

import { useGSAP } from "@gsap/react";
import { registerGsapPlugins } from "@/lib/gsap";

// Ensure plugins are registered whenever this hook is imported
if (typeof window !== "undefined") {
  registerGsapPlugins();
}

/**
 * Re-export useGSAP with automatic registration guarantee and safe scope handling.
 */
export { useGSAP, useGSAP as useGsap };

