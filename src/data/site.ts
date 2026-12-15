// Contact details shown on the site. Leave a field empty to hide it.
export const contact = {
  email: 'hello@sjevents.vip',
  phone: '(615) 200-8774',
  instagram: '',  // handle without @, e.g. 'sjevents'
  facebook: '',   // full URL
};

export const venues = [
  '1 Hotel Nashville',
  'JW Marriott',
  'The Westin',
  'W Nashville',
  'The Twelve Thirty Club',
  'The Hampton Social',
  'Four Seasons',
  'Virgin Hotels Nashville',
];

// month/day place each party on the homepage year line; `when` is the label shown.
export const parties = [
  { name: 'White Party', line: 'Head-to-toe white, a room full of light, and bass that never lets up.', hue: 0, month: 5, day: 16, when: 'May' },
  { name: 'Red, White and Boom', line: 'Fireworks over Nashville, house music under them.', hue: 210, month: 7, day: 4, when: 'July 4' },
  { name: 'Blackout', line: 'Dark tones, deep bass, and a dress code that means business.', hue: 280, month: 9, day: 16, when: 'September' },
  { name: 'Halloween', line: 'The city in costume, visuals on every wall, and a dance floor that turns wicked.', hue: 25, month: 10, day: 31, when: 'October' },
  { name: 'Christmas & Cocktails', line: 'Festive lights, holiday edits, and a room that glows until close.', hue: 140, month: 12, day: 12, when: 'December' },
  { name: "New Year's Eve", line: 'The countdown, the drop, and the first night of the year done right.', hue: 45, month: 12, day: 31, when: 'December 31' },
];

// Weekly summer pool parties: shown as their own lane on the year line and a wide card under the six.
export const pool = {
  name: 'Summer Pool Parties',
  when: 'All summer',
  line: "Every week through the summer at Nashville's best hotel pools.",
  venues: ['Four Seasons', 'JW Marriott', 'W Nashville', 'Virgin Hotels Nashville'],
};
