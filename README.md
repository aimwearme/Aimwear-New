# AIMWEAR — Digital Ecosystem Foundation

> Premium, cinematic, scroll-driven digital ecosystem for hip hop fashion, art, and culture.  
> Inspired by the motion and pacing of high-concept interactive experiences (spykercars.com).

---

## 1. Tech Stack Overview

- **Framework**: [Next.js](https://nextjs.org/) (v16 App Router, React 19, strict mode TypeScript)
- **Package Manager**: [pnpm](https://pnpm.io/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4 with unified CSS variables for design tokens in `/src/styles/tokens.css`
- **Animation Engine**: [GSAP](https://gsap.com/) + ScrollTrigger + `@gsap/react`
- **Micro-Interactions & Route Transitions**: [Motion](https://motion.dev/) (`motion/react`)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/) synchronized with GSAP's shared RAF ticker (`gsap.ticker.add((time) => lenis.raf(time * 1000))`)
- **3D Layer (Optional / Deferred)**: [Three.js](https://threejs.org/) + [@react-three/fiber](https://r3f.docs.pmnd.rs/) + [@react-three/drei](https://github.com/pmndrs/drei) (client-only, uninstantiated by default)
- **Scroll-Scrubbed Video**: High-performance canvas-based image-sequence player (`ImageSequence.tsx`) with WebP/AVIF frames + `<video>` fallback for simple background clips
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/) (isolated to global UI: loader, menu, cursor, theme)
- **Code Quality**: ESLint, Prettier with `prettier-plugin-tailwindcss`, TypeScript strict mode (`@/*` alias)

---

## 2. Getting Started & Commands

### Prerequisites

- Node.js >= 20.x
- pnpm >= 9.x
- FFmpeg (for video & frame sequence generation scripts)

### Commands

```bash
# Install dependencies
pnpm install

# Run local development server (http://localhost:3000)
pnpm dev

# Type check without emitting files
pnpm typecheck

# Run linter
pnpm lint

# Format code with Prettier
pnpm format

# Verify formatting
pnpm format:check

# Production build
pnpm build

# Start production server
pnpm start
```

---

## 3. Directory Map

```
aimwear/
├── public/
│   ├── fonts/               # Self-hosted webfonts (.woff2)
│   ├── icons/               # Brand SVGs, favicons, app icons
│   ├── images/              # Static photos, hero images, OG banners
│   ├── models/              # Optional 3D assets (.glb / .gltf)
│   ├── sequences/           # Pre-extracted frame sequences (.webp)
│   └── video/               # Optimized background video loops (.mp4 / .webm)
├── scripts/
│   ├── process-video.sh     # Bash: Compress video (MP4 + WebM) & extract poster
│   ├── process-video.ps1    # PowerShell: Compress video & poster
│   ├── extract-sequence.sh  # Bash: 30fps 1920px WebP sequence extractor
│   └── extract-sequence.ps1 # PowerShell: 30fps sequence extractor
├── src/
│   ├── app/
│   │   ├── (routes)/        # Ecosystem pages
│   │   │   ├── art/         # /art
│   │   │   ├── aura-awards/ # /aura-awards
│   │   │   ├── community/   # /community
│   │   │   ├── discovers/   # /discovers
│   │   │   ├── shop/        # /shop
│   │   │   └── steps/       # /steps
│   │   ├── layout.tsx       # Root layout (Metadata, Fonts, Providers, Shell)
│   │   ├── page.tsx         # Blank Home page with ScrollTrigger & Lenis test
│   │   ├── loading.tsx      # Route loading boundary
│   │   ├── not-found.tsx    # 404 handler
│   │   ├── robots.ts        # Dynamic robots.txt
│   │   └── sitemap.ts       # Dynamic sitemap.xml
│   ├── components/
│   │   ├── canvas/          # ImageSequence player, Scene3D skeleton
│   │   ├── layout/          # Header, Footer, Navigation, PageTransitionWrapper
│   │   ├── sections/        # Page section containers (empty placeholders)
│   │   └── ui/              # Button, Link, CustomCursor, Preloader
│   ├── hooks/
│   │   ├── useGsap.ts       # GSAP scoped context hook
│   │   ├── useIsTouch.ts    # Touch detection for cursor disable
│   │   ├── useLenis.ts      # Lenis smooth-scroll instance hook
│   │   ├── useMediaQuery.ts # SSR-safe media query
│   │   └── usePrefersReducedMotion.ts # Accessibility safeguard
│   ├── lib/
│   │   ├── constants.ts     # Routes, metadata, performance budgets
│   │   ├── easing.ts        # Cinematic bezier curves & GSAP ease presets
│   │   ├── gsap.ts          # Central GSAP + ScrollTrigger registration
│   │   └── utils.ts         # Utility helpers & class merger
│   ├── providers/
│   │   ├── GsapProvider.tsx
│   │   ├── SmoothScrollProvider.tsx # Lenis + GSAP RAF synchronization
│   │   ├── StoreProvider.tsx
│   │   └── index.tsx        # Root composed provider
│   ├── store/
│   │   └── useAppStore.ts   # Zustand UI store (loader, cursor, menu)
│   ├── styles/
│   │   ├── globals.css      # Core resets & Lenis document constraints
│   │   └── tokens.css       # Design tokens (colors, fonts, easings, spacing)
│   └── types/
│       ├── index.d.ts       # Ambient definitions
│       └── sequence.ts      # ImageSequence interfaces
├── next.config.ts           # Next.js configuration
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json            # Strict TypeScript configuration
└── README.md
```

---

## 4. Animation & Smooth Scroll Conventions

### Single GSAP Registration

- **Rule**: Never call `gsap.registerPlugin()` in component files. All plugin registrations are isolated in `@/lib/gsap`.
- Import `gsap`, `ScrollTrigger`, and `useGSAP` directly from `@/lib/gsap` or `@/hooks/useGsap`.

### Lifecycle & Cleanup Rules

- Always wrap component animations inside `useGSAP` or `gsap.context`:
  ```tsx
  import { useRef } from "react";
  import { useGSAP } from "@/hooks/useGsap";
  import { gsap, ScrollTrigger } from "@/lib/gsap";

  export function Feature() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(
      () => {
        ScrollTrigger.create({
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          // ...
        });
      },
      { scope: container }
    );

    return <div ref={container}>{/* ... */}</div>;
  }
  ```
- **React Strict Mode**: `useGSAP` automatically handles double-mount cleanup and prevents orphaned ScrollTrigger instances.
- **Route Navigation**: Any manually created ScrollTrigger instance must have `trigger.kill()` called on unmount.

### Lenis Smooth Scroll Integration

- Lenis runs on GSAP's internal ticker (`gsap.ticker.add((time) => lenis.raf(time * 1000))`).
- `ScrollTrigger.update` is bound to Lenis's `scroll` event.
- No `scrollerProxy` is required.
- Programmatic scroll is exposed via `const lenis = useLenis(); lenis?.scrollTo('#target', { offset: -80 });`.

### Accessibility & Reduced Motion

- When `usePrefersReducedMotion()` is active:
  - Lenis smooth scrolling is completely disabled.
  - ImageSequence canvas shows a static poster image without scroll-scrubbing.
  - CSS animations are truncated to `0.01ms`.

---

## 5. Asset Pipeline & Workflow

### Performance Budgets

- **Largest Contentful Paint (LCP)**: Under `2.5s`
- **Initial Hero Asset**: Under `2.0 MB`
- **Initial JavaScript Bundle**: Under `250 KB` gzipped (excluding lazy-loaded 3D scenes)
- **Target Frame Cadence**: 30 FPS for image sequence scrubbing

### Video Compression & Poster Generation

Convert raw video clips into streaming-ready web assets:

```bash
# Bash:
./scripts/process-video.sh ./raw/hero.mov ./public/video/hero

# PowerShell:
.\scripts\process-video.ps1 -InputFile "raw\hero.mov" -OutputBase "public\video\hero"
```

Outputs:

1. `public/video/hero.mp4` (H.264, CRF 23, `+faststart`)
2. `public/video/hero.webm` (VP9, CRF 30)
3. `public/video/hero_poster.webp` (Still frame extracted at 0.1s)

### Canvas Image Sequence Extraction

Extract video sequences for scroll-driven canvas scrubbing:

```bash
# Bash:
./scripts/extract-sequence.sh ./raw/hero_sequence.mov ./public/sequences/hero

# PowerShell:
.\scripts\extract-sequence.ps1 -InputFile "raw\hero_sequence.mov" -OutputDir "public\sequences\hero"
```

Settings applied:

- 30 fps sampling
- Lanczos scaling to 1920px max width
- WebP compression at quality 80
- Sequential zero-padding: `frame_0001.webp`, `frame_0002.webp`, ...

---

## 6. Deployment to Vercel

1. **Push to Git**:
   ```bash
   git add .
   git commit -m "chore: initialize AIMWEAR project foundation"
   git push origin main
   ```
2. **Connect to Vercel**:
   - Import repository in Vercel Dashboard.
   - Framework preset: **Next.js** (auto-detected).
   - Package manager: **pnpm** (auto-detected via `packageManager` field in `package.json`).
   - Build Command: `pnpm build`
   - Output Directory: `.next`
3. **Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL`: `https://your-domain.vercel.app`
