import manifest from './photos.json';

// The homepage photo slider. One flat list, not grouped by party: each entry is
// '<album-slug>/<file>' from public/photos. Order here is the order on the slider
// (the list is split in half across the two rows). Aim for 30 to 40 photos.
// To swap a photo: open it in the gallery, note the album and the file number, edit the line.
export const featured = [
  'christmas-and-cocktails-2025/035.webp',
  'memorial-day-pool-party-2023/018.webp',
  'bar-east-rooftop-2023/054.webp',
  '12-30-club-brunch-2023/028.webp',
  'hotel-fraye-soft-launch/024.webp',
  'nye-2023/039.webp',
  'christmas-and-cocktails-2022/047.webp',
  'halloween-2022/060.webp',
  'all-black-party-2022/028.webp',
  'christmas-and-cocktails-2021/041.webp',
  'blackout-2019/016.webp',
  'red-white-and-boom-2019/013.webp',
  'all-white-party-2019/025.webp',
  'pool-party-2018/015.webp',
  'white-affair-citizen-2018/026.webp',
  'christmas-and-cocktails-2017/015.webp',
  'christmas-and-cocktails-2025/082.webp',
  'memorial-day-pool-party-2023/043.webp',
  'bar-east-rooftop-2023/129.webp',
  '12-30-club-brunch-2023/067.webp',
  'hotel-fraye-soft-launch/057.webp',
  'nye-2023/094.webp',
  'christmas-and-cocktails-2022/112.webp',
  'halloween-2022/142.webp',
  'all-black-party-2022/065.webp',
  'christmas-and-cocktails-2021/097.webp',
  'blackout-2019/037.webp',
  'red-white-and-boom-2019/031.webp',
  'all-white-party-2019/058.webp',
  'pool-party-2018/035.webp',
  'white-affair-citizen-2018/061.webp',
  'christmas-and-cocktails-2017/035.webp',
  'bar-east-rooftop-2023/182.webp',
  'christmas-and-cocktails-2022/158.webp',
  'halloween-2022/201.webp',
  'christmas-and-cocktails-2021/137.webp',
];

const photos = manifest as Record<string, { f: string; w: number; h: number }[]>;

export function getFeatured() {
  return featured.flatMap((id) => {
    const [slug, f] = id.split('/');
    const p = photos[slug]?.find((x) => x.f === f);
    if (!p) return [];
    return [{ slug, src: `/photos/${slug}/t/${f}`, w: p.w, h: p.h }];
  });
}
