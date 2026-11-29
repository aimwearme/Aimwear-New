"use client";

import React from "react";

interface StoreProviderProps {
  children: React.ReactNode;
}

/**
 * StoreProvider client boundary component.
 * Allows future store hydration, persisters, or multi-store context if needed.
 */
export function StoreProvider({ children }: StoreProviderProps) {
  return <>{children}</>;
}

