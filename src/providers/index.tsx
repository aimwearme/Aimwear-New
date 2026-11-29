"use client";

import React from "react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { GsapProvider } from "./GsapProvider";
import { StoreProvider } from "./StoreProvider";

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Composed Root Providers wrapping the application tree.
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <StoreProvider>
      <GsapProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </GsapProvider>
    </StoreProvider>
  );
}

export * from "./SmoothScrollProvider";
export * from "./GsapProvider";
export * from "./StoreProvider";

