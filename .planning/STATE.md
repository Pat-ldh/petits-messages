# Project State

**Project:** Petits Messages
**Current Phase:** 1
**Status:** Not started
**Last Updated:** 2026-05-20

---

## Phase Status

| Phase | Name | Status |
|-------|------|--------|
| 1 | Card Creation & Sharing | pending |
| 2 | Animated Card Viewing | pending |
| 3 | Social Previews | pending |
| 4 | Deploy, Polish & Launch | pending |

---

## Current Focus

**Phase 1 — Card Creation & Sharing**
Migrate prototype to Next.js App Router, wire up card picker, editor, URL compression, and sharing. Deliverable: a working link a real person can receive.

---

## Accumulated Context

### Decisions Made
- Zero backend: all card data lives in the URL (deflate-raw + base64url)
- Next.js App Router + TypeScript (routing, OG meta, Vercel deploy)
- Migrate prototype CSS and logic rather than rewrite — design is already advanced
- Fonts self-hosted via `next/font` to eliminate Google Fonts runtime requests and CLS

### Key Constraints
- Share URL must be ≤ 300 chars for a 300-char message (SHARE-05)
- All animations must respect `prefers-reduced-motion` (ANIM-06)
- Vercel free tier — stateless, edge-friendly, zero backend

### Blockers
None.

---

## Session Continuity

Next action: run `/gsd:plan-phase 1` to decompose Phase 1 into executable plans.
