# Petits Messages

## What This Is

Une app web minimaliste qui permet d'envoyer de petites cartes (anniversaire, café, coucou, bravo…) via un simple lien — sans compte, sans backend, sans friction. L'expéditeur choisit une ambiance, écrit un mot, obtient un lien court. Le destinataire l'ouvre et voit une carte animée.

Projet "build en public" documenté sur LinkedIn.

## Core Value

Envoyer une carte belle et touchante en moins de 30 secondes, sans créer de compte — juste un lien.

## Requirements

### Validated

(Aucun pour l'instant — prototype existant, pas encore en prod)

### Active

- [ ] Choisir un type de carte parmi 6 ambiances (anniversaire, café, fleur, pense-à-toi, bravo, coucou)
- [ ] Composer la carte (à, message, de)
- [ ] Générer un lien court et lisible qui encode le contenu
- [ ] Partager via WhatsApp, SMS, Mail, ou copier le lien
- [ ] Destinataire voit une carte animée en ouvrant le lien
- [ ] Animation d'ouverture d'enveloppe avant révélation de la carte
- [ ] Effets visuels contextuels (confettis anniversaire, pétales fleur, etc.)
- [ ] App déployée publiquement sur le web (Vercel ou équivalent)
- [ ] Design mobile-first, PWA-ready

### Out of Scope

- Comptes utilisateurs — la simplicité sans compte est la proposition de valeur centrale
- Backend pour stocker les messages — tout reste dans le lien (URL compression)
- Réponses réelles — les "reply chips" du proto restent cosmétiques en v1
- Monétisation — v1 est un projet portfolio/LinkedIn

## Context

- Un prototype HTML+React (UMD) existe avec 4 écrans complets (Picker, Editor, Share, Received) et 6 palettes de couleur par ambiance
- Le design est très avancé : typographie Manrope + Caveat, tokens CSS par mode, animations CSS existantes
- L'URL actuelle encode tout via URLSearchParams — à remplacer par compression (base64+gzip du JSON) pour des liens plus courts
- Projet documenté en public sur LinkedIn — les choix techniques et le progression doivent être "montrables"
- Pas de préférence technique forte — Next.js recommandé pour routing propre + OG cards + Vercel deploy

## Constraints

- **Architecture**: Zero backend en v1 — tout dans le lien (URL-only)
- **Stack**: Next.js + React recommandé (migre naturellement le prototype, Vercel natif)
- **Déploiement**: Vercel free tier (statique, edge-friendly)
- **Scope**: Build en public — les phases doivent livrer des incréments montrables

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| URL compression (base64+gzip) plutôt que shortener backend | Reste zero-backend tout en raccourcissant les liens | — Pending |
| Next.js plutôt que Vite SPA | Routing propre, OG meta tags par carte, Vercel deploy trivial | — Pending |
| Migration du proto plutôt que réécriture | Le design est très avancé — réutiliser CSS et logique existante | — Pending |

## Evolution

Ce document évolue à chaque transition de phase et chaque milestone.

**Après chaque transition de phase** (via `/gsd-transition`):
1. Requirements invalidés ? → Déplacer vers Out of Scope avec raison
2. Requirements validés ? → Déplacer vers Validated avec référence de phase
3. Nouveaux requirements ? → Ajouter dans Active
4. Décisions à logger ? → Ajouter dans Key Decisions
5. "What This Is" toujours exact ? → Mettre à jour si déviation

**Après chaque milestone** (via `/gsd:complete-milestone`):
1. Revue complète de toutes les sections
2. Core Value check — toujours la bonne priorité ?
3. Audit Out of Scope — raisons toujours valides ?
4. Mettre à jour Context avec état actuel

---
*Last updated: 2026-05-20 après initialisation*
