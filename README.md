# Glyphes — site vitrine

Marketing site for *Glyphes*, a tabletop roleplaying game by Studio 1D.
Spec and design decisions: [`docs/specs/2026-12-18-site-vitrine-design.md`](docs/specs/2026-12-18-site-vitrine-design.md).
Design source of truth: the Paper file **Glyphe** (snapshots in `design/exports/`).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules · React Aria Components · next-intl · Biome.
Every page is pre-rendered for each locale (French at `/`, English draft at `/en`).

## Commands

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the build
npm run lint     # Biome: lint + format check
npm run format   # Biome: format in place
npx tsc --noEmit # type check
```

The PDFs are not in git. For local downloads, copy them into `public/telechargements/`
(`glyphes-module-coeur.pdf`, `glyphes-bestiaire.pdf`, `glyphes-temple-ecarlate.pdf`, `glyphes-fiche-personnage.pdf`).

## Where things live

| Path | What |
|---|---|
| `messages/fr.json`, `messages/en.json` | All copy and UI strings. Keys are typed from `fr.json`. |
| `src/data/jeu.ts` | Game data (peoples, creatures, eras, books): ids + images; text is in the messages under the same ids. |
| `src/styles/tokens.css` | Design tokens from Paper. |
| `src/components/ui` | Generic building blocks (Button, SectionHead, Cartouche, Sigil, StickyZone…). |
| `src/components/jeu` | Game components (DiceDemo, EraTimeline, PeopleGallery, CreatureLineup, BookShelf…). |
| `src/components/home` | Home page sections. |
| `src/app/[locale]` | Routes. |
| `src/i18n`, `src/proxy.ts` | next-intl routing and locale middleware. |
| `src/assets/art` | Artwork extracted from the PDFs (Git LFS). |

## Environment variables

| Name | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, hreflang | `http://localhost:3000` |
| `NEXT_PUBLIC_DOWNLOADS_BASE_URL` | Where the PDFs are served from (S3 + CloudFront in production) | `/telechargements` |
| `NEXT_PUBLIC_NEWSLETTER_ACTION` | Newsletter provider form endpoint; the form is inactive until set | — |
