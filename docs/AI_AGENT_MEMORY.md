# AIA Website Agent Memory

## Sitemap architecture

- Laravel/CRM owns sitemap data and XML generation.
- This React/Vite repository is not responsible for generating, fetching, caching, or serving sitemap XML.
- The frontend must never call `https://aia.in.net/webapi/public/api/getSitemap` for sitemap generation.
- The canonical public URL is `https://aia.in.net/sitemap.xml`.
- `robots.txt` references `https://aia.in.net/sitemap.xml`.
- Apache passes `sitemap.xml`, optional `sitemap_index.xml`, and `robots.txt` through without the React SPA fallback. It only redirects slash variants to the canonical no-slash file URL.
- CRM-triggered synchronization to cPanel/public HTML is a Laravel/backend integration concern. Do not implement it in React, Vite, Bun, or a frontend PHP fallback.

## URL policy

- The root URL is `https://aia.in.net/`.
- Every non-root page URL must omit a trailing slash.
- Sitemap, canonical tags, internal links, Apache rewrites, and router paths must follow the same policy.

## Safe sitemap expectations

- Do not delete a working sitemap before a replacement is validated.
- Backend publishing should validate XML, reject an empty URL set, and replace files atomically.
- Sitemap URLs must be absolute canonical URLs that return HTTP 200 and are indexable.
