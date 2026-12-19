# C-VERSE Website

Official site for **C-VERSE**.

**THINK. BUILD. EVOLVE.** · **Let's Fun-Code**  
Live domain: [cverse.co.in](https://cverse.co.in)

Phase 1 is a bilingual (English / Tamil) static site: Hi, Curriculum, Projects, Stories, Games, and Knock.

---

## Prerequisites

- [Node.js](https://nodejs.org/) **18 or newer**
- npm
- Git

---

## Setup

```bash
git clone https://github.com/yukeshkumar31/cverse-website.git
cd cverse-website
npm install
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173`.

---

## Production build

```bash
npm run build
npm run preview
```

Output is in `dist/`. GitHub Pages deploys from `main` through `.github/workflows/deploy-pages.yml`.

---

## Content updates

Edit `content/site.content.json`. See `content/README.md`.

Do not add unconfirmed projects, stories, social URLs, games, prices, scholarships, or testimonials.

---

## Scripts

| Command | What it does |
|---------|----------------|
| `npm run dev` | Local dev server |
| `npm run build` | Typecheck + production files in `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run lint` | ESLint |
| `npm test` | Unit tests |
| `npm run test:e2e` | Playwright smoke tests (after `npm run build`) |

---

## Hosting

GitHub Pages + GoDaddy DNS for `cverse.co.in`. `public/CNAME` keeps the custom domain.

Known limitation: GitHub Pages cannot set custom security response headers. See `docs/SECURITY.md`.

---

## License

Private project for C-VERSE. All rights reserved.
