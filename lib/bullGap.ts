import type { MapFile, MapStop } from '@/components/MapViewer';

// Page 9 of the chamber's guide: the trail and its trailhead parking. The page is a map with a
// short legend, so these facts are the legend's. The places on the map (at, pin) are in the
// units of data/maps/drawn/bull-gap.json. That drawing is made from the DNR's open trail data
// and Census roads and water.

export const bullGapFacts = [
  { title: 'Open to', text: 'ORVs less than 50 inches wide, including off-road motorcycles.' },
  // The guide says "DNR license (ORV sticker) required". The DNR's April 2026 map asks for both.
  { title: 'What you need', text: 'A DNR ORV license and trail permit.' },
  { title: 'On the trail', text: 'Traffic goes both ways. Stay on signed trails only.' },
];

// None of these has a street address, so directions go to the spot itself
const directions = (place: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`;

// The seven on the printed map. Spots are from the DNR's April 2026 map, except the first, which
// is only on the printed one, and Doll Road, where the DNR's spot is in the woods beside the road.
export const bullGapParking: MapStop[] = [
  { name: 'South River Road', offers: '1.1 miles east of Mio’s stoplight.', at: [317.6, 88.2], pin: [388, 168], sign: 'parking', directions: directions('Wolf Creek Trailhead, 512 S River Rd, Mio, MI 48647') },
  { name: 'Woods Trail', offers: 'Just off South River Road.', at: [609.3, 111], pin: [690, 134], sign: 'parking', directions: directions('44.647163,-84.031405') },
  { name: 'Bull Gap', offers: 'Next to the Bull Gap Hill Climb.', at: [627.4, 271.3], pin: [728, 236], sign: 'parking', directions: directions('44.617053,-84.026625') },
  { name: 'M-33', offers: 'At Hughes Lake Road, 9 miles south of Mio’s stoplight.', at: [242.8, 775.3], pin: [166, 690], sign: 'parking', directions: directions('44.5224,-84.128') },
  { name: 'Hughes Lake Road', offers: '0.8 miles east of M-33.', at: [306.2, 773], pin: [352, 850], sign: 'parking', directions: directions('44.52283,-84.111301') },
  { name: 'Doll Road', offers: 'In Ogemaw County, where Doll Road ends.', at: [666.2, 1104.4], pin: [586, 1062], sign: 'parking', directions: directions('44.4606,-84.0164') },
  { name: 'Number 391 Road', offers: 'In Ogemaw County, near the Iosco County line.', at: [1095.2, 1079.3], pin: [1034, 1128], sign: 'parking', directions: directions('44.465293,-83.903331') },
];

// The GPS icons on the printed map, which its legend calls "Link to Download GPS file". The files
// stay on the DNR's site: its policy doesn't allow copies on ours.
const gps = (file: string) => `https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/ORV/Maps-Trail/${file}.gpx`;
export const bullGapFiles: MapFile[] = [
  { name: 'Bull Gap Trail', href: gps('ORVMackLakeMotorizedTrailMAT'), at: [541, 500] },
  { name: 'Alcona Trail', href: gps('ORVAlconaCountyTrailACT'), at: [1030, 312] },
  { name: 'The Meadows Trail', href: gps('ORVTheMeadowsTrailTMT'), at: [113, 572] },
  { name: 'Rose City Trail', href: gps('ORVRoseCityTrailRCT'), at: [52, 990] },
];

type Point = [number, number];

// The ATV icons, where the printed map has them
export const bullGapSigns: { sign: 'atv'; at: Point; minor?: boolean }[] = [
  { sign: 'atv', at: [306.4, 193.4], minor: true },
  { sign: 'atv', at: [394.8, 321.0], minor: true },
  { sign: 'atv', at: [543.4, 590.0] },
  { sign: 'atv', at: [907.6, 205.8], minor: true },
  { sign: 'atv', at: [965.1, 640.0] },
  { sign: 'atv', at: [604.9, 807.8], minor: true },
  { sign: 'atv', at: [906.9, 1032.2] },
  { sign: 'atv', at: [49.4, 503.4], minor: true },
  { sign: 'atv', at: [1096.0, 310.8], minor: true },
  { sign: 'atv', at: [75.0, 1044.9], minor: true },
];

type Label = { text: string; at: Point; turn?: number; phone?: Point };

export const bullGapLabels: {
  towns: Label[];
  roads: Label[];
  signs: Label[];
  places: (Label & { spot: Point })[];
} = {
  towns: [
    { text: 'Mio', at: [180, 158], phone: [130, 200] },
    { text: 'McKinley', at: [1046, 92], phone: [1100, 104] },
  ],
  roads: [
    { text: 'S River Rd', at: [500, 114] },
    { text: 'Old State Rd', at: [870, 36] },
    { text: 'AuSable River', at: [1130, 172] },
    { text: 'Mio Dam Pond', at: [62, 100], phone: [86, 104] },
    { text: 'Zimowske Rd', at: [110, 388] },
    { text: 'E Bull Gap Rd', at: [772, 338], turn: 42 },
    { text: 'Keeley Rd', at: [760, 460] },
    { text: 'Mack Lake', at: [436, 522] },
    { text: 'Curtisville Rd', at: [740, 537] },
    { text: 'Fowler Rd', at: [535, 650], turn: -90, phone: [535, 652] },
    { text: 'Mack Lake Trl', at: [752, 640], turn: 38 },
    { text: 'Vaughn Rd', at: [690, 688] },
    { text: 'AuSable Valley River Rd', at: [1086, 347], turn: -25 },
    { text: 'Hughes Lake Rd', at: [664, 764] },
    { text: 'Deckerville Rd', at: [592, 915], turn: 76 },
    { text: 'Beal Rd', at: [1000, 997] },
    { text: 'Bull Gap Trail', at: [626, 492], phone: [648, 488] },
    { text: '(100 miles)', at: [626, 513], phone: [648, 515] },
    { text: 'Alcona Trail', at: [1070, 262], phone: [1070, 250] },
    { text: '(27 miles)', at: [1070, 283], phone: [1070, 277] },
    { text: 'The Meadows Trail', at: [112, 448], phone: [114, 440] },
    { text: '(91 miles)', at: [112, 469], phone: [114, 467] },
    { text: 'Rose City Trail', at: [146, 982], phone: [160, 980] },
    { text: '(19 miles)', at: [146, 1003], phone: [160, 1007] },
  ],
  signs: [
    { text: '72', at: [84, 121] },
    { text: '33', at: [236, 250] },
    { text: '33', at: [245, 1084] },
  ],
  places: [],
};
