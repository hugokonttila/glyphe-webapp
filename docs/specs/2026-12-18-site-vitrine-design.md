# Glyphes — marketing website: identity & spec

*Draft v0.3 · 2026-12-19 · working language EN, site content FR · v0.2: stack moved from Astro to Next.js (§7) · v0.3: hosting is a static export on S3 + CloudFront, defined in CDK (§7)*

Design source of truth: Paper file **Glyphe** (page *Identité visuelle* + page *Site — Accueil*).
Snapshots: [`design/exports/identite-visuelle.jpg`](../../design/exports/identite-visuelle.jpg) · [`accueil-desktop.jpg`](../../design/exports/accueil-desktop.jpg) · [`accueil-mobile.jpg`](../../design/exports/accueil-mobile.jpg)
Extracted artwork: [`src/assets/art/`](../../src/assets/art/) (transparent PNGs pulled from the PDFs, with alpha masks; tracked with Git LFS).

---

## 1. Intent

*Glyphes* (Studio 1D) is a modular French TTRPG that already has traction. The site's job is **reach**: turn a curious visitor (from a post, a convention, a word-of-mouth link) into someone who **downloads the game and plays it**, then stays in touch.

It is a vitrine, not a wiki: it should make people *feel* the world in 30 seconds and get the PDFs in one click.

### Who lands here
1. **Curious players** who have never heard of it — need the hook (world + magic) and proof it looks good.
2. **GMs** shopping for a new system — need "how it plays" and the beginner adventure.
3. **Existing fans** — need the downloads and the community link, fast.

### Success looks like
- Primary: downloads of the Module Cœur and *Le Temple Écarlate* (tracked events).
- Secondary: newsletter sign-ups, Discord joins.
- Quality: Lighthouse ≥ 95 on all four axes, home page < 1.2 MB on first load.

### Goals
- A distinctive identity drawn from the books (nobody should mistake it for a generic fantasy template).
- Very visual: the illustrations carry the page; copy stays short.
- Light: pre-rendered static pages, little client JavaScript beyond the framework, fast on a phone on 4G.
- Ready for English later without restructuring.

### Non-goals (v1)
- No shop / checkout, no accounts, no online character builder.
- No full rules SRD online (a 5-minute "how to play" page only; the PDF is the reference).
- No AI-play features yet — but see §11 for the reserved slot.

### Anti-goals (would be a failure even if it "works")
- Colour everywhere. The mist drains colour; the site must too.
- Heavy scroll-jacking, video backgrounds, or client-side rendering: every page is pre-rendered HTML, and interactive islands stay few and small.
- Rewriting or contradicting the lore. All in-world text is quoted or paraphrased from the books.

---

## 2. Assumptions to confirm with the authors

These were decided so the work could proceed; each is cheap to change.

| # | Assumption | Where it shows |
|---|---|---|
| A1 | The PDFs are **free downloads** (no paywall in v1). | Hero CTA "Télécharger le jeu · gratuit", Ressources |
| A2 | Community = **Discord + Instagram + newsletter**. Links TBD. | Communauté block |
| A3 | Maia Cheverry's illustrations may be used on the web, and the extracted crops are acceptable. | Everywhere |
| A4 | The **Expéditions** era (steampunk) is "à venir" and can be teased. | Époques timeline |
| A5 | French at launch. An English draft exists at `/en` (machine-quality, to be reviewed) and is not auto-detected. | §9 |
| A6 | Credits line: *Illustrations Maia Cheverry · Textes et cartographie Aoidos · Mise en page Lee Tosphère* (from the Module Cœur). | Footer |

---

## 3. Visual identity

The identity comes straight out of the books (Affinity layouts, Limelight + Poppins, grey parchment, Art-deco frames, glyph sigils, black chapter pages). The website version keeps all of it and adds one rule from the lore:

> *Dans la brume, toute couleur disparaît.* — the site is grey and ink; colour is rare and therefore meaningful.

### 3.1 Colour tokens

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--color-brume` | `#E8E8E6` | Page ground (parchment fog) | — |
| `--color-brume-clair` | `#F3F3F1` | Raised surfaces on fog | — |
| `--color-voile` | `#C4C4C0` | Frames, rules, cartouche strokes | decorative only |
| `--color-etain` | `#5E5E5A` | Secondary text on light | 5.3:1 on Brume ✅ |
| `--color-encre` | `#0C0C0C` | Text; dark "chapter" sections | 15.9:1 on Brume ✅ |
| `--color-encre-doux` | `#1C1C1B` | Raised surfaces on dark | — |
| `--color-cendre` | `#9A9A96` | Secondary text on dark | 6.9:1 on Encre ✅ |
| `--color-ecarlate` | `#A3201B` | **The** colour moment: primary CTA, *Temple Écarlate* | white text 7.6:1 ✅ |
| `--color-aurore` | `#7FD6E8` | Glyph glow — **only on Encre** | 11.8:1 on Encre ✅ |

Rules:
- Proportions ≈ 52 % Brume · 26 % Encre · 18 % greys · ≤ 4 % colour.
- **One** Cire-écarlate CTA per viewport. Secondary actions are outlined or underlined.
- The word *Écarlate* in display type uses a lighter `#D9342C` on Encre (4.2:1, OK for ≥ 24 px only).
- Aurore never appears on light backgrounds.
- The colour paintings (Deux-Rives, *la traversée*, the map) are the only full-colour imagery, placed after the visitor has scrolled through grey: colour is the reward.

### 3.2 Typography

| Voice | Family | Use |
|---|---|---|
| Titre (engraved) | **Limelight** 400 | Display only, ≥ 24 px. Title Case like the books. 112 / 64 / 56 / 32 / 24 px. Tracking −0.01em. |
| Texte (rules) | **Poppins** 300 / 400 / 600 | Body 17/28 px (300 on lead paragraphs, 400 for body). Labels 13 px 600 uppercase +0.14em. |
| Récit (in-world) | **Cormorant Garamond** italic 500 | Letters, testimonies, quotes from the world, always attributed. |

All three fonts are on Google Fonts (OFL), but they are **self-hosted and subset** (Latin + French diacritics, `font-display: swap`). Budget ≈ 110 KB WOFF2 total. Gill Sans / Lucida Calligraphy / Matura from the PDFs are dropped on purpose: licensing and weight.

### 3.3 Ornaments
- **Cartouche**: the Art-deco title frame from the books, rebuilt as an inline SVG (crisp, themeable via `currentColor`). Used for inner-page titles and the bestiary, not for every heading.
- **Glyph sigils** (`glyphe_vue`, `glyphe_feu`, `glyphe_transfert`, `glyphe_a`): used as watermarks (8–16 % opacity) and as the hero object of the magic section. Each sigil means something in the game; never use one as random decoration.
- **Awakened sigil**: on Encre, the line art turns white with an Aurore glow. In CSS: `filter: invert(1) drop-shadow(0 0 16px #7FD6E8)`, or better, ship white-stroke SVG versions so the glow can animate cheaply.
- **Chapter break**: a full-bleed Encre band with a giant faint sigil, echoing the black chapter pages of the PDFs. At most one per major section.
- No rounded corners, no drop shadows on UI. Relief comes from Brume/Encre contrast and fine rules.

### 3.4 Illustration treatments (exactly three)
- **A · Encre sur brume**: cut-out ink characters sitting on the fog, bottom edge dissolving into a Brume gradient. For peoples, creatures and the hero.
- **B · Au-delà de la brume**: the rare colour paintings, with their torn edges kept. For places and adventures only.
- **C · Trait inversé**: sketches inverted to white on Encre, for dark sections (threats, bestiary, guardians).

### 3.5 Motion (subtle, optional, respects `prefers-reduced-motion`)
- Hero fog: two texture layers drifting slowly (CSS `transform` animation, 60–90 s loop). No JS.
- Sigil awakening: when the magic section enters the viewport, the sigil's glow fades in over ~1.2 s (IntersectionObserver, < 1 KB).
- Section reveal: a short fade/translate on headings only. No parallax on text, no scroll-jacking.

---

## 4. Information architecture

```
/                       Accueil (single long, very visual page)
/univers                L'univers: la Brisure, le Flux, les époques, les factions, l'atlas
/jeu                    Le jeu: comment on joue (5 min), création de personnage, peuples, glyphes
/aventures              Index of adventures (1 for now)
/aventures/temple-ecarlate
/ressources             All downloads (PDFs, character sheet), changelog per file
/mentions-legales       Legal / credits / contact
(later) /en/...         English mirror
(later) /table          AI-play trial (see §11)
```

Navigation: `L'univers · Le jeu · Aventures · Ressources` + outlined **Télécharger** button (links to `/ressources`). On mobile: wordmark + menu icon, plus a **sticky Cire-écarlate bar** "Télécharger le jeu · gratuit" that appears after the hero and hides once the Ressources section is in view.

---

## 5. Home page: section by section

Designed in Paper (*Site — Accueil*, desktop 1440 + mobile 390). The rhythm alternates fog and ink like the books alternate parchment and black pages.

| # | Section | Ground | Content (FR) | Source in PDFs |
|---|---|---|---|---|
| 1 | **Héros** | Brume + fog texture | Label *Jeu de rôle sur table · Studio 1D*; H1 **« Le monde a perdu ses océans. »**; lead (mist, glyphs); CTA **Télécharger le jeu** (Cire) + link *Découvrir l'univers*; *Gratuit · PDF · en français*. Art: Cervidé + Hybride cut-outs, Glyphe de Vue watermark, fog fade. | Module Cœur p.1–4, races |
| 2 | **Promesses** | Brume | Three columns I / II / III: *Explorer la brume · Une magie qui se paie · Plusieurs époques*. | Avant-propos |
| 3 | **Univers** (Ch. I) | Encre | *La Brisure du Monde*; quote from Sarielle Frenn (Cormorant); map of the mists; link *Explorer l'atlas*. Then **timeline of eras**: An 0 (first evocation) · 1428 (Solstice–Nocturne treaty) · **1527 Nouvel Empire: jouable** (Aurore) · Expéditions (à venir) · 3491 (first orbital flight). | Module Cœur p.3–4, 42, 58, 64; Temple p.10 map |
| 4 | **Peuples** (Ch. II) | Brume | *Qui descendra ?*; 4 cut-outs (Arboréides, Fées végétales, Ombres, Ursidés) with one-line traits; list of all peoples in the intro. Mobile: horizontal snap carousel. | Module Cœur p.17–21 |
| 5 | **Comment on joue** (Ch. III) | Brume-clair | *Simple à lancer, riche à jouer.* The dice-pool rule in two sentences; a live example (Commune 4+, rang 2 → 5, 4, 2 = Succès); difficulty ladder Nul 0 → Mythique 12. Link *Lire les règles en 5 minutes* → `/jeu`. | Module Cœur p.5 |
| 6 | **Magie** (Ch. IV) | Encre | Awakened Glyphe de Feu sigil; *Éveillez un glyphe. Priez pour revenir.*; Flux / tempête spirituelle in 2 lines; magnitude chips Commune → Mythique (Mythique in Aurore). | Module Cœur p.42–49 |
| 7 | **Bestiaire** | Brume | *Ce qui rôde dans la brume*; line-up of gardien de fer-argent, mycoïdes, gobelin, kutka standing in fog; CTA *Ouvrir le bestiaire* (Encre button). Hover/tap shows the creature's name and a one-line threat. | Bestiaire |
| 8 | **Le Temple Écarlate** | Encre + colour painting | The colour reveal. Deux-Rives painting with torn edge; *Le Temple **Écarlate***; teaser *Criblés de dettes…*; tags *Initiation · Nouvel Empire ou Expéditions*; CTA **Télécharger l'aventure** (Cire). **No spoilers** (the "temple" twist stays in the book). | Temple p.2, p.4 |
| 9 | **Ressources** | Brume | *Tout pour jouer ce soir*; 4 items with real cover renders: Module Cœur (Nouvel Empire), Guide des Créatures, Le Temple Écarlate, Fiche de personnage éditable; each with *Télécharger* + format/size. | Covers rendered from PDFs |
| 10 | **Communauté** | Encre | *Rejoignez l'expédition*; email field + *S'inscrire*; Discord, Instagram links. | — |
| 11 | **Pied de page** | Encre | Wordmark, *Un jeu de rôle du Studio 1D*, credits, nav, legal. | Module Cœur p.1 |

Copy rules: short sentences, *vous*, a dry sense of humour like the books ("Un plan sans accroc… N'est-ce pas ?"). Every lore fact must trace back to a PDF page.

### Inner pages (lighter spec, same components)
- **/univers**: cartouche title; sections la Brume, Existence/Espace/Monde (gods), le Flux, les Époques (fuller timeline), Factions (Hydre/CMTL with blason, Messagers, Tisserands, Académie de Solstice…), Atlas (zoomable map image, no JS map library).
- **/jeu**: the 5-minute rules (épreuve, TD/rang, points de corps et d'âme, actions héroïques, glyphes) with the dice demo; the peoples gallery (all of them); *Créer un personnage en 5 étapes* pointing to the sheet.
- **/aventures/temple-ecarlate**: pitch, what's inside (2 acts, maps of Deux-Rives and the archives, NPC stat blocks in the annexes), GM tips teaser, download.
- **/ressources**: the shelf + version/date per file + licence note.

---

## 6. Components

`Nav`, `Button` (variants: `cire`, `encre`, `outline`, `link`), `SectionLabel` (Chapitre N · …), `Cartouche` (SVG frame + title, light/dark), `ChapterBreak`, `Sigil` (watermark | awakened), `Quote` (Cormorant + attribution), `PeopleCard`, `CreatureLineup`, `DiceDemo`, `EraTimeline`, `BookCard`, `NewsletterForm`, `StickyCTA` (mobile), `Footer`.

All styling through the CSS custom properties exported from Paper (§3.1, plus spacing `8 · 16 · 24 · 40 · 64 · 120`, containers `640` text / `1200` page, breakpoints `390` / `768` / `1440`).

---

## 7. Technical approach

**Decided: Next.js (App Router) + React + TypeScript**, chosen over Astro so the project stays on one mainstream React/TS stack that can grow server logic (newsletter endpoint, download counter) and, later, the AI-play app (§11).

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript strict. Every page is pre-rendered (SSG) for each locale; Server Components by default. |
| Styling | CSS Modules per component + `src/styles/tokens.css` (the Paper tokens, §3.1) + a small `globals.css` (type voices, layout helpers). No Tailwind. |
| Components | React Aria Components for the interactive pieces only: mobile menu (`DialogTrigger`/`Modal`), newsletter form (`Form`/`TextField`, localised validation). |
| i18n | `next-intl`: `[locale]` segment, `localePrefix: "as-needed"` (FR at `/`, EN at `/en`), `localeDetection: false`. All strings in `messages/{fr,en}.json`, typed against `fr.json`. Game data (`src/data/jeu.ts`) holds ids and images only; its text lives in the messages under the same ids. |
| Fonts | `next/font/google`, self-hosted: Limelight 400, Poppins 300–600, Cormorant Garamond 500 italic (not preloaded). |
| Images | Static imports from `src/assets/art` rendered by `ArtImage` (next-image-export-optimizer): resized to WebP at 10 widths at build time, no image server. |
| Motion | Pure CSS: fog drift (keyframes), section reveal and sigil awakening via scroll-driven animations (`animation-timeline: view()`), with a static fallback and `prefers-reduced-motion` respected. No JS for motion. |
| Mobile CTA | Pure CSS sticky bar inside a wrapper that ends just before the Ressources section. |
| SEO | Metadata API per page, canonical + `hreflang` alternates, `sitemap.ts`, `robots.ts`. To do: OG images, JSON-LD. |
| Quality | Biome (lint + format, Next/React domains), `tsc --noEmit`. Tests (Vitest, Playwright) once there is logic. |

**Hosting (AWS), decided 2026-12-19:** `output: "export"` → private S3 bucket behind CloudFront (origin access control), all in AWS CDK (`infra/`). Chosen over Next.js-on-Lambda (cdk-nextjs / OpenNext) and Amplify Hosting because every page is already pre-rendered: no runtime to operate, ≈ $0/month inside the CloudFront and S3 free tiers. What the Node server did moves to CloudFront: locale routing and redirects in a CloudFront Function (`infra/functions/routing.js`, unit-tested), security headers in a response headers policy, the 404 as an exported page served by an error response. PDFs in a separate retained bucket under `/telechargements/*` on the same distribution. Domain (MVP, temporary): `glyphe.taskeli.fi`, a Route 53 zone in the Glyphes account delegated from `taskeli.fi`; ACM certificate in a us-east-1 stack, read by the site stack via native cross-region stack outputs. Trade-off: any future server logic (newsletter handler, AI-play) is a separate service, which §11 already assumed.

**CI/CD:** GitHub Actions. Pull requests: Biome, type check, static build, CDK type check + tests + `cdk synth --strict` with cdk-nag (AwsSolutions). Push to `main`: the same checks, then `cdk deploy GlyphesSite`, build with the site URL, `aws s3 sync` (hashed assets immutable, pages edge-cached until the deploy's `/*` invalidation). AWS access via GitHub OIDC: a role in its own stack, trusted only for the `production` environment, which is restricted to `main`.

**Environment variables:** `NEXT_PUBLIC_SITE_URL` (canonical URLs), `NEXT_PUBLIC_DOWNLOADS_BASE_URL` (PDF CDN, defaults to `/telechargements`), `NEXT_PUBLIC_NEWSLETTER_ACTION` (provider form endpoint; the form is inactive until set).

**Analytics:** cookieless (Plausible or Umami), no consent banner; events `download:<file>`, `newsletter:subscribe`, `outbound:discord`. Not wired yet.

**Newsletter:** a plain form POST to the provider; a Route Handler can replace it later if the provider key must stay server-side.

**Performance budget (home, mobile, 4G):** LCP < 2.0 s, CLS < 0.05, JS ≤ 200 KB gzip for modern browsers (measured at first build: ≈ 190 KB, of which React + Next ≈ 140, React Aria ≈ 35, next-intl ≈ 17), fonts ≤ 120 KB (measured: 73 KB preloaded), images ≤ 800 KB above the fold. Easy wins if needed: pass strings as props to client components to drop next-intl from the client bundle; replace the React Aria form with a native one.

**Accessibility:** AA contrast (§3.1); real text everywhere except book covers (full alt text); sigil watermarks `aria-hidden`; carousels keyboard-scrollable; skip link; menu focus handling by React Aria.

---

## 8. Asset pipeline

- `src/assets/art/*.png`: extracted with PyMuPDF from the PDFs **with their alpha masks** (characters are transparent cut-outs), tracked with Git LFS. Treat as source; `next/image` generates optimised variants.
- Sigils exist in dark-line (`glyphe_*.png`) and white-line (`glyphe_*_blanc.png`) versions; the white ones carry the Aurore glow on Encre.
- Covers (`couverture_*.png`, `fiche_perso.png`) are 2× page renders.
- PDFs: `public/telechargements/` locally (gitignored); S3 + CloudFront in production.
- Missing / to request from the authors: higher-resolution originals of the key illustrations, a proper Module Cœur front cover, SVG versions of the sigils, and the Hydre blason as vector.

---

## 9. Internationalisation
French at `/`, English draft at `/en`. Every UI string and every piece of copy lives in `messages/<locale>.json` (no hard-coded text in components), so a new language is a translation job. Lore terms that stay untranslated across languages: *Glyphes, Flux*, place names (to be decided with the authors). The English copy is a first draft and needs a review before it is promoted (nav switch, sitemap).

---

## 10. Delivery plan
1. ~~Scaffold, tokens, fonts, components against the Paper file.~~ Done.
2. ~~Home page (desktop + mobile), downloads wired.~~ Done.
3. ~~`/ressources`, `/aventures/temple-ecarlate`, legal page, `/jeu`, `/univers`.~~ Done (legal page has publisher details to complete).
4. Authors' answers to §12; real community links; newsletter provider.
5. ~~CDK (S3 + CloudFront) and GitHub Actions pipeline.~~ Done. Then: domain, analytics, OG images, CSP, Lighthouse pass, launch.
6. English review.

---

## 11. Later: "La Table", AI-played trial sessions

Out of scope now, but kept in mind: an experiment where an AI GM, AI adventurers, AI NPCs and voices run sessions of *Glyphes*.

What the v1 site does to leave room for it:
- A reserved route `/table` and a nav slot that can be switched on.
- The rules and lore structured as content collections (peoples, creatures, eras, glyphs, difficulty table). That's the same structured knowledge an AI GM would need as grounding.
- The AI app itself should live separately (its own subdomain/service with a backend); the marketing site stays static and fast and only links to it.

---

## 12. Open questions for the authors
1. Are the PDFs free, pay-what-you-want, or paid? Changes the hero CTA and the Ressources section (A1).
2. Community links (Discord, Instagram…) and newsletter provider (A2).
3. Web usage rights and high-res files for Maia Cheverry's illustrations (A3).
4. Can we tease *Expéditions*, and is there a date or visual for it? (A4)
5. Domain name (e.g. `glyphes-jdr.fr`?) and whether "Studio 1D" needs its own page.
6. Any press quotes, player counts or convention appearances to use as social proof? (The design has no testimonial block yet; easy to add between §5.8 and §5.9.)
