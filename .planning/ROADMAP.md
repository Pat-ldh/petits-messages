# Roadmap — Petits Messages

**Project:** Petits Messages
**Granularity:** Coarse
**Mode:** mvp
**Coverage:** 25/25 requirements mapped
**Last updated:** 2026-05-20

---

## Phases

- [ ] **Phase 1: Card Creation & Sharing** - Sender composes a card and gets a shareable link
- [ ] **Phase 2: Animated Card Viewing** - Recipient opens the link and sees a delightful animated card
- [ ] **Phase 3: Social Previews** - Card links show rich previews in WhatsApp and iMessage
- [ ] **Phase 4: Deploy, Polish & Launch** - App is live, fast, and installable

---

## Phase Details

### Phase 1: Card Creation & Sharing
**Goal:** A sender can pick a card type, write a message, and share a working link — all in under 30 seconds, with no account.
**Mode:** mvp
**Depends on:** Nothing
**Requirements:** CARD-01, CARD-02, CARD-03, CARD-04, SHARE-01, SHARE-02, SHARE-03, SHARE-04, SHARE-05, INFRA-01, INFRA-05
**Success Criteria**:
1. User can select one of 6 card types from a visual picker and see the card rendered in the matching palette and typography.
2. User can fill in recipient name, message, and sender name and see the card preview update live as they type.
3. User can copy the card link with one tap and receive a "Copié !" confirmation; the generated URL is 300 characters or fewer for a 300-character message.
4. On mobile, user can share the link directly via the native share sheet (covering WhatsApp, iMessage, SMS); on desktop, a dedicated WhatsApp button is available.
5. The app runs on Next.js App Router with TypeScript, Manrope and Caveat fonts self-hosted, and zero Google Fonts runtime requests.
**Plans:** 3 plans
**UI hint**: yes

Plans:
- [ ] 01-01-PLAN.md — Scaffold: Node upgrade, Next.js 16 bootstrap, fflate, fonts, CSS tokens, URL codec
- [ ] 01-02-PLAN.md — Compose flow: CardTypePicker, CardEditor, CardPreview, /edit page with live preview
- [ ] 01-03-PLAN.md — Sharing + receive: SharePanel, Toast, /card decode route — full round-trip

### Phase 2: Animated Card Viewing
**Goal:** A recipient who opens a card link sees a polished envelope-open animation and contextual particle effects that match the card type.
**Mode:** mvp
**Depends on:** Phase 1
**Requirements:** ANIM-01, ANIM-02, ANIM-03, ANIM-04, ANIM-05, ANIM-06, ANIM-07
**Success Criteria**:
1. Recipient lands on the card URL and sees a closed envelope before any card content is revealed.
2. Tapping the envelope triggers a CSS flap-open animation (~600ms); card content then fades and scales into view (~400ms).
3. After reveal, a contextual particle effect fires automatically — confetti for anniversaire, petals for fleur, hearts for bisous, stars for bravo, steam wisps for café, shimmer for coucou.
4. When the device has `prefers-reduced-motion` enabled, all animations are skipped or completed instantly with no visual jank.
5. A "Envoyer une carte à quelqu'un ?" CTA is visible on the receive screen and navigates to /edit.
**Plans:** TBD
**UI hint**: yes

### Phase 3: Social Previews
**Goal:** When a card link is pasted into WhatsApp or iMessage, the chat displays a meaningful title and a thumbnail image — not a bare URL.
**Mode:** mvp
**Depends on:** Phase 1
**Requirements:** OG-01, OG-02, OG-03, OG-04
**Success Criteria**:
1. Pasting a card link in WhatsApp or iMessage produces a rich preview with a title, description, and thumbnail image — no bare URL.
2. The OG title and description are generated server-side from the decoded card payload (recipient name, card type).
3. Each of the 6 card types has a distinct 1200×630 OG image, served from `/api/og?type=[type]`, rendered using the card palette and Caveat font.
**Plans:** TBD

### Phase 4: Deploy, Polish & Launch
**Goal:** The app is publicly accessible over HTTPS, loads quickly on mobile, and can be added to the home screen.
**Mode:** mvp
**Depends on:** Phase 2, Phase 3
**Requirements:** INFRA-02, INFRA-03, INFRA-04
**Success Criteria**:
1. The app is reachable at a public HTTPS URL on Vercel with no login or special access required.
2. Lighthouse mobile performance score is 85 or higher; the app loads perceptibly in under 2 seconds on a mid-range device on 4G.
3. A PWA manifest is present: users on iOS and Android can add the app to their home screen via "Add to Home Screen."
**Plans:** TBD

---

## Progress Table

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Card Creation & Sharing | 0/3 | Not started | - |
| 2. Animated Card Viewing | 0/? | Not started | - |
| 3. Social Previews | 0/? | Not started | - |
| 4. Deploy, Polish & Launch | 0/? | Not started | - |

---

## Coverage Map

| REQ-ID | Phase |
|--------|-------|
| CARD-01 | Phase 1 |
| CARD-02 | Phase 1 |
| CARD-03 | Phase 1 |
| CARD-04 | Phase 1 |
| SHARE-01 | Phase 1 |
| SHARE-02 | Phase 1 |
| SHARE-03 | Phase 1 |
| SHARE-04 | Phase 1 |
| SHARE-05 | Phase 1 |
| INFRA-01 | Phase 1 |
| INFRA-05 | Phase 1 |
| ANIM-01 | Phase 2 |
| ANIM-02 | Phase 2 |
| ANIM-03 | Phase 2 |
| ANIM-04 | Phase 2 |
| ANIM-05 | Phase 2 |
| ANIM-06 | Phase 2 |
| ANIM-07 | Phase 2 |
| OG-01 | Phase 3 |
| OG-02 | Phase 3 |
| OG-03 | Phase 3 |
| OG-04 | Phase 3 |
| INFRA-02 | Phase 4 |
| INFRA-03 | Phase 4 |
| INFRA-04 | Phase 4 |

**Total: 25/25 requirements mapped.**
