import manifest from './photos.json';

// The homepage photo slider. One flat list, not grouped by party: each entry is
// '<album-slug>/<file>' from public/photos. Order here is the order on the slider
// (the list is split in half across the two rows). Aim for 30 to 50 photos.
// To swap a photo: open it in the gallery, note the album and the file number, edit the line.
export const featured = [
  'christmas-and-cocktails-2025/002.webp',
  'christmas-and-cocktails-2025/012.webp',
  'christmas-and-cocktails-2025/025.webp',
  'christmas-and-cocktails-2025/043.webp',
  'christmas-and-cocktails-2025/129.webp',
  'memorial-day-pool-party-2023/002.webp',
  'memorial-day-pool-party-2023/013.webp',
  'memorial-day-pool-party-2023/028.webp',
  'memorial-day-pool-party-2023/040.webp',
  'memorial-day-pool-party-2023/052.webp',
  'memorial-day-pool-party-2023/054.webp',
  'memorial-day-pool-party-2023/049.webp',
  'bar-east-rooftop-2023/037.webp',
  'bar-east-rooftop-2023/067.webp',
  'bar-east-rooftop-2023/137.webp',
  'bar-east-rooftop-2023/155.webp',
  'bar-east-rooftop-2023/191.webp',
  '12-30-club-brunch-2023/032.webp',
  '12-30-club-brunch-2023/067.webp',
  'hotel-fraye-soft-launch/047.webp',
  'hotel-fraye-soft-launch/017.webp',
  'nye-2023/142.webp',
  'nye-2023/141.webp',
  'christmas-and-cocktails-2022/059.webp',
  'christmas-and-cocktails-2022/084.webp',
  'christmas-and-cocktails-2022/181.webp',
  'halloween-2022/028.webp',
  'halloween-2022/072.webp',
  'halloween-2022/104.webp',
  'halloween-2022/106.webp',
  'halloween-2022/190.webp',
  'all-black-party-2022/074.webp',
  'all-black-party-2022/108.webp',
  'christmas-and-cocktails-2021/160.webp',
  'blackout-2019/049.webp',
  'blackout-2019/053.webp',
  'red-white-and-boom-2019/013.webp',
  'red-white-and-boom-2019/002.webp',
  'all-white-party-2019/032.webp',
  'all-white-party-2019/059.webp',
  'all-white-party-2019/065.webp',
  'all-white-party-2019/069.webp',
  'all-white-party-2019/066.webp',
  'all-white-party-2019/071.webp',
  'pool-party-2018/048.webp',
  'pool-party-2018/054.webp',
  'pool-party-2018/003.webp',
  'white-affair-citizen-2018/073.webp',
  'christmas-and-cocktails-2017/029.webp',
  'christmas-and-cocktails-2017/037.webp',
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
