# sjevents.vip

Public informational site for SJ Events (Nashville). Astro 6, static, deployed to
GitHub Pages on every push to `main`. Custom domain: `public/CNAME`.

## Event photos
Photos are picked in the SJ Events photo picker (a Claude artifact). They are exported
already resized to WebP with `sjevents-photos/export_picks.py`:
- full size (1600 px) goes in `public/photos/<slug>/NNN.webp`
- thumbnails (600 px) go in `public/photos/<slug>/t/NNN.webp`
- every photo is listed in `src/data/photos.json`

Album titles, dates and order (newest first) are in `src/data/gallery.ts`. The first
photo in an album is its cover. Commit and push, and the site redeploys in about two minutes.

## Edit text and contact details
- Contact (email, phone, Instagram, Facebook): `src/data/site.ts`
- Venues marquee and the six signature parties: `src/data/site.ts`
- Page copy: `src/pages/index.astro`

## Local
pnpm install · pnpm dev (http://localhost:4321) · pnpm build
