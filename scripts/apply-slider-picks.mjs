// Rewrites the `featured` list in src/data/featured.ts from a picks file.
// The picks come from the "Homepage slider photos" picker page (its db doc slider/picks).
// Usage: node scripts/apply-slider-picks.mjs picks.json   (a JSON array of ids, or {ids:[...]})
import { readFileSync, writeFileSync } from 'node:fs';

const raw = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const ids = Array.isArray(raw) ? raw : raw.ids;
const manifest = JSON.parse(readFileSync('src/data/photos.json', 'utf8'));
const ok = ids.filter((id) => {
  const [slug, f] = String(id).split('/');
  return manifest[slug]?.some((p) => p.f === f);
});
const dropped = ids.filter((id) => !ok.includes(id));
if (!ok.length) throw new Error('No valid photo ids in the picks file.');
const file = 'src/data/featured.ts';
const src = readFileSync(file, 'utf8');
const list = `export const featured = [\n${[...new Set(ok)].map((id) => `  '${id}',`).join('\n')}\n];`;
const next = src.replace(/export const featured = \[[\s\S]*?\];/, list);
writeFileSync(file, next);
console.log(`${new Set(ok).size} photos written to ${file}` + (dropped.length ? `; skipped ${dropped.length} unknown: ${dropped.join(', ')}` : ''));
