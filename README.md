# sjevents.vip

Public informational site for SJ Events (Nashville). Astro 6, static, deployed to
GitHub Pages on every push to `main`. Custom domain: `public/CNAME`.

## Add event photos
1. Put photos in `src/assets/gallery/<album-slug>/` (jpg, png or webp). They are
   resized and optimized at build time, sorted by file name.
2. Name one `cover.jpg` to choose the album cover (otherwise the first photo is used).
3. New album? Add `{ slug, title, date?, venue?, blurb? }` to `src/data/gallery.ts`
   (a folder that is not listed still shows up, titled from its folder name).
4. Commit and push. The site redeploys in about a minute.

## Edit text and contact details
- Contact (email, phone, Instagram, Facebook): `src/data/site.ts`
- Venues marquee and the six signature parties: `src/data/site.ts`
- Page copy: `src/pages/index.astro`

## Local
pnpm install · pnpm dev (http://localhost:4321) · pnpm build
