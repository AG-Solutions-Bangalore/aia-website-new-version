# Project AI Rules — AIA Website

## Git Operations
- **Do Not Automate Git Commits or Pushes**: Never run `git commit` or `git push` commands automatically. The user will manually review, stage, commit, and push all code changes themselves.

## Development Principles
- **Apply Ponytail Minimalism**: Read existing files first, reuse before creating, use the minimum that works. Never write a new component, file, or utility if an existing one can be reused or extended with a prop or argument.

## Strict Trailing Slash Policy (Permanent Standard)
- **Universal Strict NO Trailing Slash Policy**:
  - All page and route URLs across the site (`/about-aia`, `/blogs`, `/blogs/:slug`, `/cams`, `/cisa`, `/cfe-curriculum`, `/cia-curriculum`, `/cia-challenge-curriculum`, `/contact`, `/alumni-network`, `/corporate-training`, `/policies`, `/terms-and-conditions`, `/enroll-now`, etc.) must **NEVER** have a trailing slash.
  - The root home page (`/`) is the ONLY route with a trailing slash.
  - All internal links, sitemaps, canonical tags, server rewrites, and client routers must strictly adhere to this standard.

## Sitemap Ownership (Permanent Architecture)
- The Laravel/CRM backend is the sole owner of sitemap data and generation.
- The frontend must not fetch `getSitemap` to generate, serve, or refresh XML. Do not add sitemap generation to React, Vite middleware, Vite build hooks, Bun scripts, or frontend PHP files.
- The canonical public sitemap is `https://aia.in.net/sitemap.xml`. `robots.txt` must reference that URL.
- Apache must pass backend-owned `sitemap.xml`, optional `sitemap_index.xml`, and `robots.txt` through without the SPA fallback or cross-sitemap redirects. Only canonicalize a file URL with a trailing slash to its no-slash form.
- Any CRM-to-frontend sitemap synchronization belongs to the Laravel/cPanel deployment integration (for example, a signed server-to-server sync), not this React repository.
- If frontend code is changed, preserve sitemap pass-through rules and never reintroduce a client-side sitemap dependency.
