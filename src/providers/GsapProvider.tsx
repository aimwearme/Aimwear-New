"use client";

import React, { useEffect } from "react";
import { registerGsapPlugins } from "@/lib/gsap";

interface GsapProviderProps {
  children: React.ReactNode;
}

/**
 * GsapProvider ensures that GSAP and its plugins are safely initialized
 * once per application lifecycle on the client side.
 */
export function GsapProvider({ children }: GsapProviderProps) {
  useEffect(() => {
    registerGsapPlugins();
  }, []);

  return <>{children}</>;
}

