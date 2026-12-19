# Architecture

C-VERSE Phase 1 is a static React + Vite site hosted on GitHub Pages.

## Layers

- `content/site.content.json` — all visitor-facing copy and facts
- `src/content/` — zod schema and loader
- `src/theme/` — tokens only
- `src/components/` — UI with no hardcoded marketing copy
- `src/pages/` — routes
- `src/lib/` — i18n, SEO, game helpers
- `public/` — logo, favicon, CNAME, game originals when confirmed

## Routes

`/`, `/curriculum`, `/curriculum/:courseSlug`, `/curriculum/:courseSlug/:subSlug`, `/projects`, `/projects/:slug`, `/stories`, `/stories/:slug`, `/games`, `/games/:slug`, `/knock`, `/privacy-policy`, `/terms`, and a 404 page.

GitHub Pages serves `404.html` (a copy of `index.html`) so deep links load the SPA.

## Content rules

Unconfirmed projects, stories, social URLs, and games stay empty. Legal pages describe the current static site and still need counsel review.
