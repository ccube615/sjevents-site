import manifest from './photos.json';

// One album per event night, newest first. Photos are pre-sized WebP files in
// public/photos/<slug>/ (full, 1600 px) and public/photos/<slug>/t/ (thumbnail, 600 px),
// listed in src/data/photos.json. Regenerate both with sjevents-photos/export_picks.py.
export type Album = { slug: string; title: string; date: string; venue?: string };

export const albums: Album[] = [
  { slug: 'kane-brown-christmas-party-2026', title: 'Kane Brown Christmas Party', date: 'December 2026' },
  { slug: 'christmas-and-cocktails-2025', title: 'Christmas & Cocktails', date: 'December 2025' },
  { slug: 'memorial-day-pool-party-2023', title: 'Memorial Day Pool Party', date: 'May 2023', venue: 'Virgin Hotels Nashville' },
  { slug: 'bar-east-rooftop-2023', title: 'Bar East Rooftop', date: 'April 2023', venue: 'Bar East' },
  { slug: '12-30-club-brunch-2023', title: 'The Twelve Thirty Club Brunch', date: 'April 2023', venue: 'The Twelve Thirty Club' },
  { slug: 'hotel-fraye-soft-launch', title: 'Hotel Fraye Soft Launch', date: 'January 2023', venue: 'Hotel Fraye' },
  { slug: 'nye-2023', title: "New Year's Eve", date: 'Ringing in 2023' },
  { slug: 'christmas-and-cocktails-2022', title: 'Christmas & Cocktails', date: 'December 2022' },
  { slug: 'halloween-2022', title: 'Halloween', date: 'October 2022', venue: 'W Nashville' },
  { slug: 'all-black-party-2022', title: 'Blackout', date: 'September 2022' },
  { slug: 'christmas-and-cocktails-2021', title: 'Christmas & Cocktails', date: 'December 2021' },
  { slug: 'blackout-2019', title: 'Blackout', date: 'October 2019' },
  { slug: 'red-white-and-boom-2019', title: 'Red, White & Boom', date: 'July 2019' },
  { slug: 'all-white-party-2019', title: 'White Party', date: 'May 2019' },
  { slug: 'pool-party-2018', title: 'Pool Party', date: 'May 2018' },
  { slug: 'white-affair-citizen-2018', title: 'The White Affair', date: 'May 2018', venue: 'Citizen' },
  { slug: 'christmas-and-cocktails-2017', title: 'Christmas & Cocktails', date: 'December 2017' },
  { slug: 'white-affair-pastime', title: 'The White Affair', date: 'September 2017', venue: 'Pastime' },
];

export type Photo = { full: string; thumb: string; w: number; h: number };

const photos = manifest as Record<string, { f: string; w: number; h: number }[]>;

export function getAlbums() {
  return albums.map((a) => {
    const list: Photo[] = (photos[a.slug] ?? []).map((p) => ({
      full: `/photos/${a.slug}/${p.f}`,
      thumb: `/photos/${a.slug}/t/${p.f}`,
      w: p.w,
      h: p.h,
    }));
    return { ...a, photos: list, cover: list[0] };
  });
}
