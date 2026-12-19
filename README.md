# Glyphes — site vitrine

Marketing site for *Glyphes*, a tabletop roleplaying game by Studio 1D.
Spec and design decisions: [`docs/specs/2026-12-18-site-vitrine-design.md`](docs/specs/2026-12-18-site-vitrine-design.md).
Design source of truth: the Paper file **Glyphe** (snapshots in `design/exports/`).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules · React Aria Components · next-intl · Biome.
Every page is pre-rendered for each locale (French at `/`, English draft at `/en`) and exported as static files (`output: "export"`).
Hosting: S3 + CloudFront on AWS, defined with CDK in [`infra/`](infra/README.md); GitHub Actions checks every pull request and deploys `main`.

## Commands

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/ (+ image optimisation)
npm run preview  # serve out/ like CloudFront does: http://localhost:4173
npm run lint     # Biome: lint + format check
npm run format   # Biome: format in place
npm run typecheck # generate Next types, then tsc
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
| `src/i18n` | next-intl routing. On AWS, locale routing is done by a CloudFront Function (`infra/functions/routing.js`). |
| `src/assets/art` | Artwork extracted from the PDFs (Git LFS). Rendered through `ArtImage`, resized to WebP at build time. |
| `infra/` | AWS CDK app: S3 + CloudFront, routing function, GitHub deploy role. See [`infra/README.md`](infra/README.md). |
| `.github/workflows` | `ci.yml` (pull requests), `deploy.yml` (push to `main`). |
| `scripts/` | `serve-export.mjs` (`npm run preview`), `upload-site.sh` (upload `out/` + invalidate CloudFront). |

## Environment variables

| Name | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, hreflang | `http://localhost:3000` |
| `NEXT_PUBLIC_DOWNLOADS_BASE_URL` | Where the PDFs are served from (same CloudFront distribution in production) | `/telechargements` |
| `NEXT_PUBLIC_NEWSLETTER_ACTION` | Newsletter provider form endpoint; the form is inactive until set | — |
