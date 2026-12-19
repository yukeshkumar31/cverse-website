# Security notes (Phase 1)

This site is a static GitHub Pages build. It does not collect form data, run analytics, or accept game uploads.

## Implemented

- HTTPS through GitHub Pages
- No secrets in the client bundle
- No third-party font CDN
- Language preference in `localStorage` only
- Game visitor copies, when games exist, stay in `sessionStorage`
- Game preview iframe uses `sandbox="allow-scripts"` without `allow-same-origin`
- Production `Content-Security-Policy` via meta tag

## Cannot fully meet on GitHub Pages

- Custom HSTS, COOP, CORP, or Permissions-Policy response headers
- Server-side rate limiting, CSRF protection, health checks, or structured server logs

A later host with response headers would close those gaps.

## Games

Original HTML files belong in `public/games/<slug>/original.html` and must stay read-only. Submissions are FUTURE: no mailto upload and no auto-publish.
