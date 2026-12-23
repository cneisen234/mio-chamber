// The AuSable River page: page 7 of the chamber's printed visitors guide.
//
// What each stop has is copied from the printed table, which shows it as signs too. `at` is where the stop sits on
// our map and `pin` is where its number goes, both measured on data/maps/drawn/ausable-river.json.
// Positions come from the Forest Service's own site coordinates; 1, 5, 7, 10 and 15 aren't
// in that list, so they're measured from the official map.

import type { MapStop } from "@/components/MapViewer";

const directions = (place: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`;

export const ausableStops: MapStop[] = [
  { name: "DNR M-33 River Access", has: ["restrooms", "canoe", "ramp", "picnic", "fee"], at: [138.6, 200.2], pin: [180.8, 234.6], directions: directions("Mio Au Sable River Launch, Mio, MI 48647") },
  { name: "Loud's Rest Stop", has: ["restrooms", "canoe", "fishing"], at: [243.7, 182.4], pin: [251.4, 122.1], directions: directions("44.66194,-84.1053") },
  { name: "AuSable Loop Campground", has: ["restrooms", "canoe", "camp", "fee"], at: [270.8, 252.7], pin: [232.3, 314.7], directions: directions("Au Sable Loop Campground and Day Use Area, Mio, MI 48647") },
  { name: "River Dune", has: ["restrooms", "canoe", "camp", "fishing"], at: [280.3, 261.6], pin: [295.3, 331.9], directions: directions("River Dune Campground, Mio, MI 48647") },
  { name: "AuSable Scenic Overlook", has: ["overlook", "picnic"], at: [311.8, 188.9], pin: [323.9, 122.1], directions: directions("Au Sable River Scenic Overlook, Mio, MI 48647") },
  { name: "Meadow Springs", has: ["restrooms", "canoe", "camp", "fishing"], at: [392.1, 216], pin: [403, 152.6], directions: directions("Meadow Springs Campground, Mio, MI 48647") },
  { name: "DNR Comins Flats Access", has: ["restrooms", "canoe", "ramp", "fishing"], at: [534.7, 229.1], pin: [547.1, 297.6], directions: directions("Au Sable River - Comins Flats Boat Launch, Mio, MI 48647") },
  { name: "Cathedral Pines", has: ["restrooms", "canoe", "camp", "fishing"], at: [710.7, 227.5], pin: [684.4, 291.8], directions: directions("Cathedral Pines Campground, Mio, MI 48647") },
  { name: "Davis Rest Stop", has: ["restrooms", "canoe", "fishing"], at: [766.7, 252.4], pin: [783.6, 181.2], directions: directions("Davis Rest Stop, Mio, MI 48647") },
  { name: "McKinley Trail Camp", has: ["restrooms", "camp"], at: [856.5, 321.7], pin: [842.7, 389.1], directions: directions("McKinley Trail Camp for the Shore to Shore Horseback and Hiking Trail, Mio, MI 48647") },
  { name: "McKinley Landing", has: ["restrooms", "canoe", "fishing"], at: [1001.8, 311], pin: [1031.6, 379.6], directions: directions("44.64214,-83.94137") },
  { name: "Buttercup", has: ["restrooms", "canoe", "camp", "fishing"], at: [1129.1, 319.5], pin: [1115.5, 255.6], directions: directions("44.64084,-83.91383") },
  { name: "O'Brien Lake", has: ["canoe", "fishing"], at: [1271, 306.7], pin: [1298.6, 242.3], directions: directions("44.64281,-83.88314") },
  { name: "Bear Island", has: ["canoe", "camp"], at: [1219.3, 370.2], pin: [1201.3, 309], directions: directions("Bear Island Campsite, Au Sable River, MI") },
  // A stretch of campsites, not one place, so there are no directions to give
  { name: "Primitive Camps", has: ["camp"], at: [1340.3, 421.8], pin: [1312, 482.6] },
  { name: "Gabions Campground", has: ["restrooms", "canoe", "camp", "fishing", "fee"], at: [1437.3, 446.2], pin: [1394, 501.7], directions: directions("44.62135,-83.84719") },
  { name: "AuSable Highbanks Overlook", has: ["overlook"], at: [1474.4, 460.2], pin: [1537.1, 419.7], directions: directions("Au Sable Scenic River Highbanks Overlook, MI") },
  { name: "4001 Bridge Landing", has: ["restrooms", "canoe", "picnic", "fishing", "fee"], at: [1480.8, 507.2], pin: [1539, 553.2], directions: directions("4001 Bridge Landing, Au Sable River, MI") },
];

/** Other places to fish, marked on the printed map without a number */
export const ausableFishing: { sign: "fishing"; at: [number, number]; minor?: boolean }[] = [
  { sign: "fishing", at: [303, 233], minor: true },
  { sign: "fishing", at: [351.5, 221], minor: true },
  { sign: "fishing", at: [372, 253] },
  { sign: "fishing", at: [864, 262], minor: true },
  { sign: "fishing", at: [898, 275] },
  { sign: "fishing", at: [958.1, 309] },
  { sign: "fishing", at: [1077.3, 369.1], minor: true },
  { sign: "fishing", at: [1189.9, 374.8], minor: true },
  { sign: "fishing", at: [1238.5, 392] },
  { sign: "fishing", at: [1379.7, 379.6] },
];

export const ausableMapLabels = {
  towns: [
    { text: "Mio", at: [104, 284], phone: [70, 336] },
    { text: "McKinley", at: [1027.7, 263.2], phone: [950, 140] },
  ],
  roads: [
    { text: "McKinley Rd", at: [459.3, 186.9], turn: 0, phone: [520, 150] },
    { text: "F-32", at: [922.8, 249.9], turn: 10 },
    { text: "S River Rd", at: [608.1, 269], turn: 0 },
    { text: "S River Rd", at: [913.3, 354.8], turn: -14 },
    { text: "Old State Rd", at: [1130, 180], turn: 0 },
    { text: "F-32", at: [1388, 236], turn: 32 },
    { text: "F-4001", at: [1209, 548.4], turn: -22 },
    { text: "AuSable Rd", at: [1468.4, 314.7], turn: 72 },
    { text: "Loud Creek Trails", at: [402, 446] },
    { text: "Shore-to-Shore Trail", at: [690, 452], turn: 0 },
  ],
  signs: [
    { text: "33", at: [135, 419.7] },
    { text: "72", at: [50, 245] },
  ],
  places: [
    { text: "Mio Ranger Station", at: [84, 146], phone: [98, 140], spot: [162, 159], sign: "ranger" },
  ],
} satisfies Record<string, { text: string; at: [number, number]; turn?: number; phone?: [number, number]; spot?: [number, number]; sign?: "ranger" }[]>;
