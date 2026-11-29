import React from "react";

/**
 * Route loading boundary skeleton.
 */
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <span className="font-mono text-xs tracking-wider text-[var(--color-text-muted)] uppercase">
        Loading...
      </span>
    </div>
  );
}
