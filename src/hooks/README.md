# /src/hooks

Custom React hooks for client animation, scroll observation, and device capabilities:

- `useLenis.ts`: Returns the active Lenis smooth-scroll instance or helper methods.
- `useGsap.ts`: Scoped GSAP animation context hook for automatic cleanup on route change / unmount.
- `useMediaQuery.ts`: SSR-safe responsive media query hook.
- `usePrefersReducedMotion.ts`: Detects `prefers-reduced-motion: reduce` preference to bypass heavy scroll/canvas scrubbing.
- `useIsTouch.ts`: Detects touch devices to cleanly disable desktop-only effects like custom cursor.
