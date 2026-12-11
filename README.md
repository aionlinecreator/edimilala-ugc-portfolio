# Edi Milala — AI & SaaS Product Demo Portfolio

**Positioning:** AI & SaaS Product Demo Creator  
**Brand:** Edi Milala  
**Framework:** Astro (static output) + TypeScript + Custom CSS  
**Hosting:** Cloudflare Pages (static deploy, 100% free tier)

## What's included

- Responsive editorial homepage (`src/pages/index.astro`) with reusable `SiteHeader` and `SiteFooter`.
- Data-driven project case studies (`/work/[slug]/` via `src/data/projects.ts` & `src/components/ProjectCaseStudy.astro`).
- Published **KAMI.so** independent product demo sample (compressed 1080×1920 / 30 FPS / 7.15 MB MP4) with prominent spec-work disclosure and storyboard frames.
- Published **Native Academy** in-house content & copywriting case study with end-to-end scope and original Instagram Reel links.
- Draft placeholders for **UNO Global** and **Freebuff** (unpublished until final edits are approved).
- Custom illustrated portrait favicons (`favicon.ico`, `32x32`, `192x192`, `apple-touch-icon`), 1200×630 Open Graph social card, sitemap (`@astrojs/sitemap`), `robots.txt`, JSON-LD structured data, and custom `404.astro` page.

## Local Development

Requires Node.js `>=20.19.0` (`.nvmrc` set to `22`).

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Production static files are generated in `dist/`.

## Updating Personal Details & Adding New Projects

- **Contact & social links:** Edit `src/data/site.ts`. Leave `instagramUrl` empty to keep Instagram hidden until your personal creator profile is live.
- **Adding UNO Global / Freebuff:** See `docs/PROJECT-CASE-STUDY-TEMPLATE.md` and `docs/CONTENT-AND-DISCLOSURE-RULES.md`. Only set `published: true` in `src/data/projects.ts` once the final video and disclosure copy are approved.

## Free Deployment (Cloudflare Pages)

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `22` (read automatically from `.nvmrc`)
- **Single-file limit:** 25 MiB per file on Cloudflare Pages (current KAMI.so video is 7.15 MiB).
