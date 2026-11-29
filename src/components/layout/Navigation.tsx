"use client";

import React from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { useAppStore } from "@/store/useAppStore";
import { motion, AnimatePresence } from "motion/react";

/**
 * Fullscreen / Mobile Navigation Overlay Skeleton
 * Wired to Zustand isMenuOpen state with clean motion enter/exit.
 */
export function Navigation() {
  const isMenuOpen = useAppStore((state) => state.isMenuOpen);
  const setMenuOpen = useAppStore((state) => state.setMenuOpen);

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          key="nav-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[var(--z-overlay)] flex flex-col justify-center bg-[var(--color-bg-primary)] px-[var(--container-gutter)]"
        >
          <nav className="flex flex-col gap-6" aria-label="Overlay Navigation">
            {ROUTES.map((route) => (
              <Link
                key={route.path}
                href={route.path}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-light tracking-tight transition-colors hover:text-[var(--color-accent)] md:text-4xl"
              >
                {route.label}
              </Link>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

