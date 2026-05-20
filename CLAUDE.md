<!-- GSD:project-start source:PROJECT.md -->
## Project

**Petits Messages**

Une app web minimaliste qui permet d'envoyer de petites cartes (anniversaire, café, coucou, bravo…) via un simple lien — sans compte, sans backend, sans friction. L'expéditeur choisit une ambiance, écrit un mot, obtient un lien court. Le destinataire l'ouvre et voit une carte animée.

Projet "build en public" documenté sur LinkedIn.

**Core Value:** Envoyer une carte belle et touchante en moins de 30 secondes, sans créer de compte — juste un lien.

### Constraints

- **Architecture**: Zero backend en v1 — tout dans le lien (URL-only)
- **Stack**: Next.js + React recommandé (migre naturellement le prototype, Vercel natif)
- **Déploiement**: Vercel free tier (statique, edge-friendly)
- **Scope**: Build en public — les phases doivent livrer des incréments montrables
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack
| Tool | Version | Purpose | Confidence |
|------|---------|---------|------------|
| Next.js | 16.x (latest) | Framework — App Router, routing, OG generation | HIGH |
| React | 19.x (bundled with Next.js) | UI rendering | HIGH |
| TypeScript | 5.x (bundled) | Type safety | HIGH |
| Tailwind CSS | 4.x (default in create-next-app) | Utility styling | HIGH |
| motion | 12.x (formerly framer-motion) | Animation library | MEDIUM |
| fflate | 0.8.x | Browser-native gzip/deflate for URL compression | MEDIUM |
| next/og (ImageResponse) | bundled with Next.js 16 | OG card image generation | HIGH |
| Vercel | free tier | Hosting — serverless + CDN | HIGH |
| pnpm | 9.x | Package manager — faster, saves disk | MEDIUM |
## Key Choices Explained
### Framework: Next.js 16 App Router (not Vite SPA, not Astro)
### URL Compression: fflate
- **pako** — The classic browser gzip library (wraps zlib). Well-known but adds ~50KB gzipped. Last meaningful update 2021. No tree-shaking.
- **fflate** — Pure JS, no WASM, 8KB gzipped. Tree-shakeable. Supports both sync and async APIs. Browser-first design. Active maintenance. Faster than pako in benchmarks. Has both `gzip` and `deflate` modes.
- **CompressionStream API** — Native browser API (available in all modern browsers as of 2024). Async-only (returns a ReadableStream). More complex to use for simple JSON→URL encoding, requires async/await throughout the encode/share path. No polyfill for edge cases. Viable but adds code complexity for marginal savings.
- **LZ-string** — Tiny, purpose-built for URL-safe compression of strings. Very simple API. However, compression ratio is noticeably worse than gzip for JSON payloads — fflate produces shorter URLs.
### Animation: motion (formerly Framer Motion)
- Envelope open: `motion.div` with `rotateX` or `scaleY` transition
- Card reveal: `AnimatePresence` + `initial={{ opacity: 0, y: 20 }}`
- Contextual effects (confetti, petals): CSS `@keyframes` particles spawned via React state — keeps the motion bundle lean
- Stagger text entrance: `motion.p` with `transition={{ delay: staggerIndex * 0.1 }}`
### OG Image Generation: next/og (ImageResponse), bundled in Next.js 16
- `import { ImageResponse } from 'next/og'` — already included in Next.js App Router, no install needed
- Works as an Edge Function on Vercel (Node.js runtime also supported)
- The `app/api/og/route.tsx` approach accepts query params: `/api/og?type=birthday&to=Marie`
- Generates 1200×630 PNG images using Satori (HTML/CSS subset → SVG → PNG)
- **Constraint:** Only flexbox CSS subset supported — no CSS Grid, no transforms beyond basics
- **Font constraint:** Only TTF, OTF, WOFF. No WOFF2. For Caveat (handwritten font): download TTF at build time via `readFile`
- **Bundle limit:** 500KB per OG route — well within range for card images
### Deployment: Vercel (standard, not static export)
- `git push` → Vercel auto-detects Next.js → builds and deploys
- Static pages (Picker, Editor, Share screens) served from CDN edge
- OG image route runs as Edge Function (scales to zero, no idle cost)
- Free tier supports serverless function invocations generously for a hobby project
- `next/font` self-hosts Manrope and Caveat fonts at build time — no Google Fonts requests at runtime, zero CLS (Cumulative Layout Shift)
### What NOT to Use
| Library | Why Not |
|---------|---------|
| `next export` / `output: 'export'` | Disables OG image routes — social card previews would not work |
| `pako` | 50KB+ gzipped, unmaintained since 2021, no tree-shaking. Use fflate instead |
| `lz-string` | Worse compression ratio than deflate for JSON payloads |
| `framer-motion` (old package name) | Rebranded to `motion` in 2024. Install `motion`, import from `motion/react` |
| `GSAP` | Overkill for this project; paid license needed for club plugins |
| `@react-spring` | Physics-model adds complexity without benefit for card entrance sequences |
| `Astro` | Wrong architecture for a fully-interactive React SPA with client-side state |
| `Vite SPA` | OG previews require server-side rendering — pure SPA cannot serve crawlers |
| `create-react-app` | Deprecated, unmaintained since 2023 |
| `styled-components` / `emotion` | The prototype uses CSS custom properties (tokens) — stick with that + Tailwind for layout |
## Installation Sequence
# Bootstrap
# Animation
# URL compression
# Fonts (self-hosted via next/font — no separate install)
# Manrope: available via next/font/google
# Caveat: available via next/font/google
# Both are downloaded at build time and self-hosted — no runtime Google requests
# OG image generation: already bundled in Next.js App Router
# import { ImageResponse } from 'next/og'
## Open Questions
## Sources
- Next.js 16.2.6 official docs — Installation: https://nextjs.org/docs/app/getting-started/installation (verified 2026-05-19)
- Next.js 16.2.6 official docs — Static Exports: https://nextjs.org/docs/app/guides/static-exports (verified 2026-05-19)
- Next.js 16.2.6 official docs — OG Image file convention: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image (verified 2026-05-19)
- Vercel official docs — OG Image Generation: https://vercel.com/docs/og-image-generation (last updated 2026-02-17)
- Vercel official docs — Next.js on Vercel: https://vercel.com/docs/frameworks/nextjs (last updated 2026-03-02)
- motion (formerly Framer Motion) — rebranding confirmed via training data (MEDIUM confidence, no direct doc fetch available in this session)
- fflate — browser compatibility and API confirmed via training data (MEDIUM confidence, no direct npm fetch available in this session)
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
