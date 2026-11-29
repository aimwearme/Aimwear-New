# /src/app

Next.js App Router root directory:

- `layout.tsx`: Root HTML structure, typography definitions (self-hosted / next/font), metadata & viewport specifications, and provider wrappers.
- `page.tsx`: Blank Home page with verification test harnesses for Lenis smooth scrolling and GSAP ScrollTrigger.
- `loading.tsx`: Route loading fallback.
- `not-found.tsx`: Accessible 404 route skeleton.
- `robots.ts` & `sitemap.ts`: Dynamic metadata and search crawler route handlers.
- `(routes)/`: Route groups containing skeletons for the planned AIMWEAR ecosystem pages:
  - `aura-awards/`
  - `shop/`
  - `discovers/`
  - `art/`
  - `steps/`
  - `community/`
