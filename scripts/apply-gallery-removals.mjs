// Takes photos off the gallery: removes them from src/data/photos.json, deletes their
// files (public/photos/<slug>/<f> and t/<f>) and drops them from the homepage slider list.
// The ids come from the "Gallery clean-up" page (its db doc gallery/remove).
// Usage: node scripts/apply-gallery-removals.mjs removals.json   (a JSON array of ids, or {ids:[...]})
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';

const raw = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const ids = new Set(Array.isArray(raw) ? raw : raw.ids);
const manPath = 'src/data/photos.json';
const man = JSON.parse(readFileSync(manPath, 'utf8'));
let removed = 0;
const perAlbum = {};
for (const slug of Object.keys(man)) {
  const keep = man[slug].filter((p) => !ids.has(`${slug}/${p.f}`));
  const gone = man[slug].length - keep.length;
  if (!gone) continue;
  if (!keep.length) throw new Error(`Refusing to empty the album ${slug}; remove it from gallery.ts instead.`);
  for (const p of man[slug]) {
    if (!ids.has(`${slug}/${p.f}`)) continue;
    for (const f of [`public/photos/${slug}/${p.f}`, `public/photos/${slug}/t/${p.f}`]) if (existsSync(f)) rmSync(f);
  }
  man[slug] = keep;
  removed += gone;
  perAlbum[slug] = gone;
}
writeFileSync(manPath, JSON.stringify(man));
const featPath = 'src/data/featured.ts';
const feat = readFileSync(featPath, 'utf8');
const lines = feat.split('\n');
const kept = lines.filter((l) => { const m = l.match(/^\s*'([^']+)',\s*$/); return !(m && ids.has(m[1])); });
writeFileSync(featPath, kept.join('\n'));
console.log(`${removed} photos removed`, perAlbum, `| slider entries dropped: ${lines.length - kept.length}`);
