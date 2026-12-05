# DESIGN.md — OmnioEdge ("Vellum & Sea-Glass")

> Formalized and applied via `vibe-to-ui` | Date: 2026-12-06 | Concept ID: `vellum-sea-glass`

---

## Overview

### Product Definition
- **Product Name**: OmnioEdge (`OmnioEdge F.Z.E.`)
- **One-liner**: Whole-business UAE commercial & technology growth partner unifying custom websites, ecommerce, SEO/GEO, brand narrative, custom software, and applied AI under one accountable partner.
- **Product Stage**: Growth (production Astro marketing & advisory platform with 183+ static routes, estimator, and live GST appointment booking).

### Target Users
- **Primary**: UAE & GCC founders, managing directors, and commercial leads across Retail & Ecommerce, Distribution & Trading, and Professional Services evaluating fixed-scope execution over disconnected agency retainers.
- **Secondary**: Operations & finance decision-makers reviewing governance benchmarks, `AED` margin recovery calculators, and technical disclosures (`Algoscale`, `Insighto.ai`).

### Core Use Cases
1. **Immediate Executive Clarity**: Understand OmnioEdge's whole-business promise above the fold within 2 seconds without agency hype or SaaS clutter.
2. **Commercial Proof Inspection**: Compare vendor governance (`ComparisonMatrix`), inspect the interactive `AED 480,000` Trace Report, and model margin leakage (`#estimator`).
3. **Consultation Conversion**: Select a Dubai Time (`GST / UTC+4`) consultation slot with founder Seemant (`#book`) or submit a direct Edge Audit brief (`#contact`).

### Product Personality
- **Tone**: Calm, unhurried, partner-led advisory credibility ("private boardroom folio" rather than noisy performance agency theater).
- **Metaphor**: Uncoated cotton rag paper sheets layered with translucent frosted vellum, indexed with subtle terracotta clay tabs and verified by cool sea-tumbled sage glass markers.

---

## Page Context
- **Primary page type**: `landing` (Commercial executive advisory landing page)
- **Secondary modifier**: Interactive proof & conversion surface (margin estimator + Dubai GST calendar scheduler)
- **Density**: `low` on hero & narrative chapters; structured `medium` on governance tables, Trace Report ledger, and booking grids
- **Interaction model**: Scroll-guided narrative inspection -> interactive Proof/Estimator -> GST Calendar slot reservation
- **Confirmed layout direction**: Direction C — **Vellum & Sea-Glass** (*Quiet Natural Material*, seeded from `material-paper-glass.png`)

### Spatial / Layout DNA
- **Content density**: Airy narrative breath (`max-w-[58ch]`–`65ch` prose) transitioning smoothly into tabular-aligned numeric modules.
- **Hero architecture**: Full-width cotton-paper showcase featuring the natural morning-light layered folio & sea-glass hero photography (`/design-assets/dir-c-hero.webp`) behind a left-anchored `Newsreader` editorial promise and a right-aligned Frosted Vellum Studio card preserving the interactive 3D core sculpture.
- **Card / surface logic**: Layered stationery folio geometry (`border-folio: rgba(28,27,24,0.12)` + solid tactile parchment offset `4px 4px 0 #EFECE3, 4px 4px 0 1px rgba(28,27,24,0.10)` replacing blurry drop-shadow clouds).
- **Dark contrast chapters**: Warmed espresso charcoal (`#1C1B18` / `#25231F`) so dark proof blocks harmonize organically with `#F7F4EE` cotton rag instead of cold steel gray.
- **Tabular discipline**: All `AED` amounts, percentages, coordinates, and Dubai Time (`GST`) controls lock `font-variant-numeric: tabular-nums`.

---

## Color Palette (Direction C — Vellum & Sea-Glass)

| Role | Hex | Usage |
|---|---|---|
| Primary Action (`--color-terracotta`) | `#B84C32` | Primary CTAs, numbered section accents, active tab underlines, editorial italic accents (`#963923` hover; `5.14:1` AA on white) |
| Verified Outcome (`--color-seaglass`) | `#2E6454` | Verified UAE SLA pills, fixed-scope governance labels, payback milestones (`#5CC4A3` on `#1C1B18` dark surfaces) |
| Canvas (`--color-canvas`) | `#F7F4EE` | Primary warm uncoated cotton-paper backdrop |
| Surface Alt (`--color-parchment`) | `#EFECE3` | Secondary parchment containers, folio edge offsets, alternate bands |
| Frosted Vellum (`--color-surface`) | `#FFFFFF` / `rgba(255,255,255,0.88)` | Elevated cards, forms, interactive estimators |
| Dark Ink Chapter (`--color-obsidian`) | `#1C1B18` | High-contrast chapter frames (`ProblemSection`, `BookingCalendar`, `Footer`) |
| Dark Surface (`--color-obsidian-surface`) | `#25231F` | Elevated cards within `#1C1B18` dark chapters |
| Text Primary (`--color-ink`) | `#1C1B18` | Headings, strong body copy, active triggers |
| Text Secondary (`--color-ink-secondary`) | `#45423B` | Body prose & descriptions |
| Text Muted (`--color-ink-muted`) | `#615D54` | Captions, table labels, secondary metadata (`5.9:1` AA on `#F7F4EE`) |
| Border / Hairline (`--color-hairline`) | `rgba(28, 27, 24, 0.12)` | Crisp folio dividers and card borders |

---

## Typography

- **Heading / Display**: `Newsreader` (optical book serif, weight `400`, subtle italic accents for key phrases; metric-matched `Newsreader Fallback`)
- **Body / Operational UI**: `DM Sans` (weights `400`, `500`, `600`; metric-matched `Plus Jakarta Sans Fallback`)
- **Monospace / Telemetry**: `IBM Plex Mono` (`400`, `500`, `600`; strict `tabular-nums`)
- **Multilingual / Fallback**: `'DM Sans', 'Plus Jakarta Sans Fallback', 'Noto Sans Arabic', system-ui, sans-serif`
- **Scale**: Body floor `16.5px`–`18px` (`1.65`–`1.68` line-height); Hero H1 `clamp(2.35rem, 4.9vw, 4.45rem)`.

---

## Motion System

- **Selected Engine Strategy**: Keep existing lightweight CSS reveal + IntersectionObserver pipeline in `src/scripts/animations.ts` plus existing deferred Three.js/GSAP interactive modules (`hero-3d.ts`, `gcc-globe.ts`), unified onto **Vellum & Sea-Glass "Folio Slide & Settle"** motion tokens.
- **Duration Tokens**: `--motion-fast: 240ms`, `--motion-folio: 520ms`
- **Easing Token**: `--motion-ease-folio: cubic-bezier(0.25, 1, 0.5, 1)`
- **Signature Motif**: *Folio Slide & Settle* (`10px` gentle Y settle + opacity entrance; subtle `-2px` tactile paper lift without card zoom).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` immediately locks reveals visible and sets transition/animation durations to `0.01ms`.

---

## Icon System & Visual Assets

- **UI Chrome Strategy**: Inline semantic geometric SVGs locked to `16px–24px`, `stroke-width="1.5"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `color: currentColor`. Zero raw Unicode emojis anywhere in UI markup.
- **Applied Manifest**: `public/design-assets/design-assets.manifest.json`
- **Deployed Assets**:
  - `/design-assets/dir-c-hero.webp` — `hero` (`1376×768`) · Cotton rag, frosted vellum, terracotta divider & sage sea-glass weight hero photography
  - `/design-assets/dir-c-feature.webp` — `feature` (`1264×848`) · Three staggered audit folios bound with brass clip & sea-glass prism (`MethodSection` 14-Day Edge Audit spotlight)
  - `/design-assets/dir-c-texture.webp` — `texture` (`1024×1024`) · Uncoated cotton rag paper surface texture
