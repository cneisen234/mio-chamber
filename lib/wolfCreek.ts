import type { MapSign } from '@/components/MapIcons';
import type { MapStop } from '@/components/MapViewer';

// Page 8 of the chamber's guide: the trail system, its numbered posts and where to get on it.
// The places on the map (at, pin) are in the units of data/maps/drawn/wolf-creek.json. That
// drawing is made from the Forest Service's trail data, the river's banks from the USGS and
// Census roads. The posts and the miles between them are copied from the printed map, and the
// miles match the trail data.

export const wolfCreekFacts = [
  { title: 'Good for', text: 'Walking, biking, cross-country skiing and snowshoeing.' },
  { title: 'Along the way', text: 'River views, diverse plant life and abundant wildlife, with signs about the area’s history and ecology.' },
];

const directions = (place: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`;

export const wolfCreekAccess = [
  {
    name: 'DNR Parking Lot',
    text: '0.5 miles north of Mio’s stoplight. The trail starts here at post 10.',
    directions: directions('Mio Au Sable River Launch, Mio, MI 48647'),
  },
  {
    // The guide says 2.0 miles east of Mio, but Google and the trail data both put it 1.1 miles away
    name: 'County Road 602',
    text: 'The Wolf Creek Trailhead, east of Mio on South River Road. Best for winter sports. The trail starts here at post 1.',
    directions: directions('Wolf Creek Trailhead, 512 S River Rd, Mio, MI 48647'),
  },
];

export const wolfCreekPosts: MapStop[] = [
  { name: 'Post 1', offers: '0.14 mile to post 2 and 0.76 mile to post 3. Next to the trailhead on County Road 602.', at: [900.7, 762.2], pin: [960, 738] },
  { name: 'Post 2', offers: '0.14 mile to post 1, 0.45 mile to post 3 and 0.66 mile to post 5.', at: [826.1, 685.4], pin: [768, 704] },
  { name: 'Post 3', offers: '0.45 mile to post 2, 0.76 mile to post 1, and two ways to post 4: 0.19 mile or 0.25 mile.', at: [871.4, 384.1], pin: [934, 402] },
  { name: 'Post 4', offers: '0.15 mile to post 5, 0.57 mile to post 7, and two ways to post 3: 0.19 mile or 0.25 mile.', at: [810.4, 274.1], pin: [752, 200] },
  { name: 'Post 5', offers: '0.12 mile to post 6, 0.15 mile to post 4 and 0.66 mile to post 2.', at: [710.4, 280.2], pin: [692, 352] },
  { name: 'Post 6', offers: '0.12 mile to post 5, 0.32 mile to post 7 and 0.37 mile to post 8.', at: [635, 314.3], pin: [604, 376] },
  { name: 'Post 7', offers: '0.25 mile to post 8, 0.32 mile to post 6 and 0.57 mile to post 4.', at: [548.2, 171.7], pin: [576, 232] },
  { name: 'Post 8', offers: '0.21 mile to post 9, 0.25 mile to post 7 and 0.37 mile to post 6.', at: [431.8, 289.7], pin: [438, 362] },
  { name: 'Post 9', offers: '0.21 mile to post 8 and 0.25 mile to post 10. A boardwalk and a bridge cross Wolf Creek on the way to post 10.', at: [345.9, 307.7], pin: [348, 384] },
  { name: 'Post 10', offers: '0.25 mile to post 9. Next to the DNR Parking Lot.', at: [218.2, 378.1], pin: [230, 446] },
];

// Where the trail crosses Wolf Creek
export const wolfCreekSigns: { sign: MapSign; at: [number, number] }[] = [{ sign: 'bridge', at: [274.5, 332.6] }];

export const wolfCreekLabels = {
  towns: [
    { text: 'Mio', at: [160, 800] },
  ],
  roads: [
    { text: 'AuSable River', at: [454, 126], phone: [474, 96] },
    { text: 'Wolf Creek', at: [430, 560], phone: [474, 590] },
    { text: 'McKinley Rd', at: [302, 142], turn: -44 },
    { text: 'S River Rd', at: [560, 736] },
  ],
  small: [
    { text: '0.25 mile', at: [268, 368] },
    { text: '0.21 mile', at: [404, 270] },
    { text: '0.37 mile', at: [526, 380] },
    { text: '0.12 mile', at: [676, 278], turn: -22 },
    { text: '0.66 mile', at: [742, 500], turn: -90 },
    { text: '0.14 mile', at: [876, 706], turn: 38 },
    { text: '0.76 mile', at: [962, 606], turn: 68 },
    { text: '0.25 mile', at: [908, 352], turn: 90 },
    { text: '0.19 mile', at: [818, 340], turn: 62 },
    { text: '0.15 mile', at: [758, 254] },
    { text: '0.57 mile', at: [706, 136] },
    { text: '0.25 mile', at: [504, 244], turn: -40 },
    { text: '0.45 mile', at: [858, 560], turn: -82 },
    { text: '0.32 mile', at: [684, 214] },
  ],
  signs: [
    { text: '33', at: [95, 560] },
    { text: '72', at: [40, 746] },
  ],
  places: [
    { text: 'Mio Ranger Station', at: [240, 62], spot: [237.5, 92.9], minor: true, sign: 'ranger' },
    { text: 'DNR Parking Lot', at: [112, 432], phone: [134, 512], spot: [143.2, 396.2], sign: 'parking' },
    { text: 'Trailhead', at: [820, 830], phone: [790, 846], spot: [868.2, 791.8], sign: 'trailhead' },
  ],
} satisfies {
  towns: Name[]; roads: Name[]; small: Name[]; signs: Name[]; places: (Name & { spot: [number, number]; minor?: boolean; sign?: MapSign })[];
};

type Name = { text: string; at: [number, number]; turn?: number; phone?: [number, number] };
