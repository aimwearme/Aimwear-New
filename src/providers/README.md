# /src/providers

Application-wide client context providers:

- `SmoothScrollProvider.tsx`: Initializes Lenis, synchronizes RAF loop with GSAP ticker, integrates with ScrollTrigger, respects reduced motion, and ensures clean lifecycle cleanup.
- `GsapProvider.tsx`: Guarantees single-time GSAP plugin registration across the application.
- `StoreProvider.tsx`: Zustand store boundary provider.
- `index.tsx`: Composed provider wrapping the root layout.
