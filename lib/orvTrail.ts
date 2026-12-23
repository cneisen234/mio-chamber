import type { MapSign } from '@/components/MapIcons';
import type { MapFile, MapStop } from '@/components/MapViewer';

// Page 10 of the chamber's guide: the Mio Trail (25 miles) and the Mio Route (15 miles). The page
// is a map with a legend, so these facts are the legend's. The places on the map (at, pin) are in the units of
// data/maps/drawn/orv-trail.json. That drawing is made from the DNR's open trail data and Census
// roads and water, and matches the DNR's April 2026 map.

export const orvFacts = [
  { title: 'ATV trail', text: 'For ORVs less than 50 inches wide, including off-road motorcycles.' },
  { title: 'ORV route', text: 'For ORVs of all sizes, including off-road motorcycles.' },
  // The guide says "DNR license (ORV sticker) required". The DNR's April 2026 map asks for both.
  { title: 'What you need', text: 'A DNR ORV license and trail permit. On the route, you don’t need them if your vehicle is licensed by the Secretary of State.' },
  { title: 'On the trail', text: 'Traffic goes both ways. Stay on signed trails only.' },
];

const directions = (place: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`;

// The parking lot's spot is from the DNR's April 2026 map (44.74044952, -84.22282709), which is
// where Google Maps has this name.
export const orvStops: MapStop[] = [
  { name: 'Trailhead parking', offers: 'Helmer Lake Road at Richardson Road, northwest of Mio.', at: [215.7, 1010.5], pin: [292, 1082], sign: 'parking', directions: directions('Mio ORV Route Trailhead, Muskrat Lake Rd, Lewiston, MI 49756') },
  { name: 'Muskrat Lake State Forest Campground', offers: 'On Muskrat Lake Road, at the west end of the route.', at: [78, 879], pin: [48, 960], sign: 'camp', directions: directions('Muskrat Lake State Forest Campground, Muskrat Lake Rd, Lewiston, MI 49756') },
];

// The GPS icons on the printed map. The files stay on the DNR's site: its policy doesn't allow
// copies on ours. `minor` ones repeat a trail and are left off when the map is small.
const gps = (file: string) => `https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/ORV/Maps-Trail/${file}.gpx`;
const trail = { name: 'Mio Trail', href: gps('ORVMioTrailMIT') };
const route = { name: 'Mio Route', href: gps('ORVMioRouteMIR') };
const huntCreek = { name: 'Hunt Creek Motorcycle Trail', href: gps('HuntCreekMotorcycleTrailHCM') };
const meadows = { name: 'Mio to Meadows motorcycle trail', href: gps('MioToMeadowsMCCCTMotorcycleTrailMMM') };
export const orvFiles: MapFile[] = [
  { ...trail, at: [524, 482] },
  { ...route, at: [796, 435] },
  { ...huntCreek, at: [624, 74] },
  { ...meadows, at: [47, 1118] },
  { ...trail, at: [1069, 288], minor: true },
  { ...trail, at: [424, 944], minor: true },
  { ...route, at: [1088, 780], minor: true },
  { ...huntCreek, at: [1034, 112], minor: true },
];

// The motorcycle trails that meet this one. The license each needs is from the printed legend, and
// the cross country trail is the map's yellow band.
export const orvMotorcycle: { name: string; text: string; gps?: string }[] = [
  { name: 'Hunt Creek Motorcycle Trail', text: '36 miles. Motorcycles only, with a DNR ORV license and trail permit.', gps: huntCreek.href },
  { name: 'Mio to Meadows', text: '10 miles. Motorcycles only, licensed by the Secretary of State.', gps: meadows.href },
  { name: 'Michigan Cross Country Cycle Trail', text: 'Follows Hunt Creek, the west side of the Mio Trail, and Mio to Meadows.' },
];

type Point = [number, number];

// The trail signs, where the printed map has them
export const orvSigns: { sign: MapSign; at: Point; minor?: boolean }[] = [
  { sign: 'atv', at: [318, 682], minor: true },
  { sign: 'atv', at: [600, 336] },
  { sign: 'atv', at: [985, 130], minor: true },
  { sign: 'atv', at: [1073, 474] },
  { sign: 'atv', at: [431, 893] },
  { sign: 'orv', at: [520, 698] },
  { sign: 'orv', at: [772, 373], minor: true },
  { sign: 'orv', at: [1043, 766] },
  { sign: 'orv', at: [168, 951], minor: true },
  { sign: 'moto', at: [706, 168] },
  { sign: 'moto', at: [1079, 34] },
  { sign: 'plated', at: [125, 1018] },
];

// M-33 comes up from Mio and turns east to Fairview. These aren't on the printed map, which has no town.
export const orvArrows: { at: Point; turn: number }[] = [{ at: [1378, 1182], turn: 0 }, { at: [958, 1217], turn: 122 }];

type Label = { text: string; at: Point; turn?: number; phone?: Point | null };

export const orvLabels: {
  towns: Label[];
  roads: Label[];
  signs: Label[];
  places: (Label & { spot: Point })[];
} = {
  towns: [
    { text: 'Mio Trail', at: [340, 500], phone: [320, 520] },
    { text: 'Mio Route', at: [872, 520], phone: [811, 582] },
  ],
  roads: [
    { text: '(25 miles)', at: [340, 522], phone: [320, 547] },
    { text: '(15 miles)', at: [872, 542], phone: [818, 609] },
    { text: 'Hunt Creek', at: [546, 98], phone: [554, 140] },
    { text: 'Motorcycle Trail', at: [546, 119], phone: [554, 166] },
    { text: '(36 miles)', at: [546, 140], phone: [554, 192] },
    { text: 'Mio to Meadows', at: [130, 1070] },
    { text: '(10 miles)', at: [130, 1091] },
    { text: 'Hill Rd', at: [280, 46] },
    { text: 'Centerline Rd', at: [453, 134], turn: -90 },
    { text: 'Oak Lake Rd', at: [340, 207] },
    { text: 'Pennsylvania Crossing Rd', at: [336, 336], turn: 13, phone: [316, 334] },
    { text: 'Penn Rd', at: [646, 402], turn: -36 },
    { text: 'Nancy Brown Rd', at: [100, 689] },
    { text: 'Farrington Rd', at: [90, 528] },
    { text: 'N Mount Tom Rd', at: [932, 304], turn: -90, phone: [930, 316] },
    { text: 'Bailey Rd', at: [1020, 370] },
    { text: 'Cedar Run Rd', at: [1280, 610], turn: -90 },
    { text: 'Boiling Springs Rd', at: [1288, 206], phone: null },
    { text: 'Esch Rd', at: [808, 718] },
    { text: 'Snake Branch Rd', at: [544, 849], phone: [554, 883] },
    { text: 'Noodles Lake Rd', at: [340, 880], turn: 86 },
    { text: 'Richardson Rd', at: [236, 1116], turn: -90, phone: [240, 616] },
    { text: 'Helmer Lake Rd', at: [712, 1044] },
    { text: 'Yordy Rd', at: [772, 962], turn: -90 },
    { text: 'Caldwell Rd', at: [1122, 1090], turn: -90 },
    { text: 'Perry Creek Rd', at: [1246, 1100], turn: -90 },
    { text: 'Miller Rd', at: [360, 1172] },
    { text: 'To Fairview', at: [1310, 1172], phone: [1326, 1170] },
    { text: 'To Mio', at: [1010, 1220] },
    { text: 'Bundoff Rd', at: [828, 811] },
    { text: 'Lee Rd', at: [40, 380] },
    { text: 'Muskrat Lake Rd', at: [49, 762], turn: 66, phone: null },
    { text: 'Muskrat Lake', at: [122, 838], phone: [137, 808] },
    { text: 'Indian Lake', at: [152, 596], phone: [138, 600] },
    { text: 'Noodles Lake', at: [150, 660], phone: [132, 660] },
    { text: 'Rudd Lake', at: [216, 448] },
    { text: 'Horseshoe Lake', at: [1136, 980], phone: [1118, 983] },
  ],
  signs: [{ text: '33', at: [1190, 1182] }],
  places: [],
};
