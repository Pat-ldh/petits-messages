# Requirements — Petits Messages

**Project:** Petits Messages
**Version:** v1
**Last updated:** 2026-05-20

---

## v1 Requirements

### Card Creation

- [ ] **CARD-01**: User can select one of 6 card types (anniversaire, café, fleur, pense-à-toi, bravo, coucou) from a visual picker
- [ ] **CARD-02**: User can compose a card by entering recipient name (à), message text, and sender name (de)
- [ ] **CARD-03**: User sees a live preview of the card updating as they type, with the correct palette and typography for the selected type
- [ ] **CARD-04**: Each card type displays with its distinct color palette (6 palettes ported from prototype CSS tokens)

### URL Compression & Sharing

- [ ] **SHARE-01**: Card data (type, to, message, from) is encoded into a compressed URL using deflate-raw + base64url — no backend storage
- [ ] **SHARE-02**: User can copy the card link to clipboard with a single tap; a "Copié !" toast confirms success
- [ ] **SHARE-03**: On iOS/Android, user can share via the native share sheet (Web Share API) covering WhatsApp, iMessage, SMS, and any installed app
- [ ] **SHARE-04**: User can share via a dedicated WhatsApp deep link button (works on desktop WhatsApp Web)
- [ ] **SHARE-05**: Share URL is ≤ 300 characters for a card with a 300-character message

### Card Viewing & Animation

- [ ] **ANIM-01**: Recipient opens the card URL and sees a closed envelope before the card content
- [ ] **ANIM-02**: Recipient taps/clicks the envelope and it opens with a CSS animation (rotateX flap, ~600ms ease-in-out)
- [ ] **ANIM-03**: After the envelope opens, the card content is revealed with an entrance animation (scale + fade-in, ~400ms)
- [ ] **ANIM-04**: Message text is displayed in Caveat handwriting font with the correct card palette
- [ ] **ANIM-05**: Each card type triggers a distinct contextual particle effect after reveal (confetti for anniversaire, petals for fleur, hearts for bisous, stars for bravo, steam wisps for café, shimmer for coucou)
- [ ] **ANIM-06**: All animations are disabled or instant-completed when `prefers-reduced-motion` is active
- [ ] **ANIM-07**: Receive screen shows a soft "Envoyer une carte à quelqu'un ?" CTA that navigates to /edit (viral loop)

### OG Social Previews

- [ ] **OG-01**: When a card link is shared in WhatsApp/iMessage, the chat shows a rich link preview (title + thumbnail image)
- [ ] **OG-02**: OG title and description are generated server-side from the card payload via Next.js `generateMetadata`
- [ ] **OG-03**: Each of the 6 card types has a distinct static OG image (1200×630) served via `/api/og?type=[type]`
- [ ] **OG-04**: The `/api/og` edge route renders OG images using the card type palette and Caveat font (TTF loaded from `public/`)

### Infrastructure & Delivery

- [ ] **INFRA-01**: The prototype (HTML + React UMD) is migrated to Next.js 16 App Router with TypeScript
- [ ] **INFRA-02**: The app is deployed on Vercel and publicly accessible via HTTPS
- [ ] **INFRA-03**: App loads in under 2 seconds on a mid-range mobile device on 4G (Lighthouse mobile performance ≥ 85)
- [ ] **INFRA-04**: App includes a minimal PWA manifest (name, icons, `display: standalone`) enabling "Add to Home Screen"
- [ ] **INFRA-05**: Fonts (Manrope + Caveat) are self-hosted via `next/font` — no runtime Google Fonts requests, zero CLS

---

## v2 / Deferred

- Character limit counter with URL length estimate in the editor
- SMS and email deep link buttons (Web Share API covers them natively on mobile)
- Dynamic OG images with personalized recipient name in the preview
- Typography reveal animation (character-by-character or line-by-line)
- Haptic feedback on envelope open (Web Vibration API)
- Service worker for offline asset caching
- PWA push notifications

---

## Out of Scope (v1)

- **User accounts / login** — kills the core value proposition (30-second card, zero friction)
- **Backend message storage** — all data in URL; zero backend is a project constraint
- **Real replies / two-way messaging** — reply chips are cosmetic; messaging is out of scope
- **Custom image upload** — CDN cost, abuse surface; 6 curated types cover the occasions
- **Sound / music** — autoplay audio is a mobile anti-pattern
- **Analytics dashboard for senders** — requires backend; out of scope
- **Multi-language / i18n** — French-first for v1
- **Dark mode toggle** — card type palettes are the visual identity; dark mode adds complexity
- **Card scheduling** — requires backend + cron

---

## Traceability

| REQ-ID | Phase | Status |
|--------|-------|--------|
| CARD-01 | Phase 1 | Pending |
| CARD-02 | Phase 1 | Pending |
| CARD-03 | Phase 1 | Pending |
| CARD-04 | Phase 1 | Pending |
| SHARE-01 | Phase 1 | Pending |
| SHARE-02 | Phase 1 | Pending |
| SHARE-03 | Phase 1 | Pending |
| SHARE-04 | Phase 1 | Pending |
| SHARE-05 | Phase 1 | Pending |
| INFRA-01 | Phase 1 | Pending |
| INFRA-05 | Phase 1 | Pending |
| ANIM-01 | Phase 2 | Pending |
| ANIM-02 | Phase 2 | Pending |
| ANIM-03 | Phase 2 | Pending |
| ANIM-04 | Phase 2 | Pending |
| ANIM-05 | Phase 2 | Pending |
| ANIM-06 | Phase 2 | Pending |
| ANIM-07 | Phase 2 | Pending |
| OG-01 | Phase 3 | Pending |
| OG-02 | Phase 3 | Pending |
| OG-03 | Phase 3 | Pending |
| OG-04 | Phase 3 | Pending |
| INFRA-02 | Phase 4 | Pending |
| INFRA-03 | Phase 4 | Pending |
| INFRA-04 | Phase 4 | Pending |

---

## Definition of Done

A requirement is considered done when:
1. The feature works correctly on mobile (iOS Safari + Android Chrome)
2. The feature works without a user account or backend call
3. Animation requirements additionally pass `prefers-reduced-motion` compliance
4. OG requirements additionally pass validation in WhatsApp or Twitter Card Validator
