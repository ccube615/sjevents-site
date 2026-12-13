import type { ImageMetadata } from 'astro';

// One entry per event album. Photos live in src/assets/gallery/<slug>/
// Drop .jpg/.jpeg/.png/.webp files into that folder; they appear automatically,
// sorted by file name. A file named cover.* becomes the album cover.
export type Album = { slug: string; title: string; date?: string; venue?: string; blurb?: string };

export const albums: Album[] = [
  { slug: 'all-white-party', title: 'The All White Party' },
  { slug: 'all-black-party', title: 'The All Black Party' },
  { slug: 'halloween', title: 'Halloween' },
  { slug: 'fourth-of-july', title: 'Fourth of July' },
  { slug: 'christmas-party', title: 'Christmas Party' },
  { slug: 'new-years-eve', title: "New Year's Eve" },
];

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/gallery/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export type Photo = { src: ImageMetadata; name: string };

function photosBySlug(): Map<string, Photo[]> {
  const map = new Map<string, Photo[]>();
  for (const [path, mod] of Object.entries(files)) {
    const [, , , , slug, name] = path.split('/');
    if (!map.has(slug)) map.set(slug, []);
    map.get(slug)!.push({ src: mod.default, name });
  }
  for (const list of map.values()) list.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  return map;
}

const titleFromSlug = (s: string) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export function getAlbums() {
  const photos = photosBySlug();
  const known = new Set(albums.map((a) => a.slug));
  const extra = [...photos.keys()].filter((s) => !known.has(s)).map((slug) => ({ slug, title: titleFromSlug(slug) }));
  return [...albums, ...extra].map((a) => {
    const list = photos.get(a.slug) ?? [];
    const coverFile = list.find((p) => /^cover\./i.test(p.name));
    // cover.* (if present) leads the album; otherwise the first photo is the cover.
    const ordered = coverFile ? [coverFile, ...list.filter((p) => p !== coverFile)] : list;
    return { ...a, photos: ordered, cover: ordered[0] };
  });
}
