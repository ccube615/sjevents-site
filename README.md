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

## Homepage photo slider
The two drifting rows of photos under "Past nights" come from one hand-picked list in
`src/data/featured.ts` (30 to 40 photos, any party). Each line is `<album-slug>/<file>`,
e.g. `halloween-2022/059.webp`. Swap a line to change a photo; the order is the slider order.

Suri picks these in the **Homepage slider photos** page (a Claude artifact:
https://claude.ai/artifact/Fdp4cM4pAKSH1gP4dK6rLd). The picks save to that page's database
(doc `slider/picks`). To put them on the site, Claude reads that doc, saves the ids to a JSON file,
then runs `node scripts/apply-slider-picks.mjs <file>`, builds and pushes. The picker's photo sheets
are made by `sjevents-photos/slider-picker/build.py` (re-run it and republish after adding albums).

## Hero video
`public/video/hero-wide.mp4` (desktop, three clips side by side) and `hero-tall.mp4`
(phones), muted loops with no sound track, plus a `.jpg` poster for each.

## Edit text and contact details
- Contact (email, phone, Instagram, Facebook): `src/data/site.ts`
- Venues marquee and the six signature parties: `src/data/site.ts`
- Page copy: `src/pages/index.astro`

## Local
pnpm install · pnpm dev (http://localhost:4321) · pnpm build
