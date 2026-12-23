import type { MapSign } from '@/components/MapIcons';
import type { MapStop } from '@/components/MapViewer';

// Page 6 of the chamber's guide: the boardwalk and how to drive there. The places on the
// map (at, pin) are in the units of data/maps/drawn/luzerne-boardwalk.json. That drawing is
// made from Census roads and creeks and the Forest Service's own trail and road
// data, with the names from the printed map. Checked against USGS maps and aerial photos.

export const boardwalkFacts = [
  { title: 'Length', text: 'A half mile. The boardwalk itself is not a loop trail.' },
  { title: 'Who uses it', text: 'Hikers and horseback riders. Horseback riders built it.' },
  { title: 'Beyond it', text: 'An extensive network of hiking and horse trails.' },
];

// Google Maps doesn't know Forest Road 3023, so directions go to where it leaves Galloway Road
const turnoff = 'https://www.google.com/maps/dir/?api=1&destination=44.60369,-84.26348';

export const boardwalkDrive: MapStop[] = [
  { name: 'M-72 traffic light in Luzerne', offers: 'Drive south on Deeter Road for 1/2 mile.', at: [470, 179], pin: [424, 116], sign: 'light' },
  { name: 'Palmer Road', offers: 'Turn left (east) and go 1/4 mile.', at: [471.7, 436.2], pin: [440, 468] },
  { name: 'Galloway Road', offers: 'Turn right (south) and drive 3/8 mile.', at: [595.2, 435.4], pin: [552, 470] },
  { name: 'Forest Road 3023', offers: 'Turn left onto this two-track and drive until it ends.', at: [662.9, 608], pin: [630, 636], directions: turnoff },
  { name: 'Luzerne Boardwalk parking area', offers: 'The end of the road, on the Shore-to-Shore Trail.', at: [759.2, 582.1], pin: [752, 668], sign: 'parking' },
];

// Where the creek is crossed: by M-72 and Park Rd, whose bridges are side by side and share a sign, and by the trail
export const boardwalkSigns: { sign: MapSign; at: [number, number] }[] = [
  { sign: 'bridge', at: [579, 172] },
  { sign: 'bridge', at: [799, 428.9] },
];
// M-72 carries on west, and northeast to Mio
export const boardwalkArrows: { at: [number, number]; turn: number }[] = [
  { at: [24, 178], turn: 180 },
  { at: [786, 22], turn: -50 },
];

export const boardwalkLabels = {
  towns: [
    { text: 'Luzerne', at: [350, 158], phone: [300, 150] },
    { text: 'Luzerne Boardwalk', at: [962, 402], phone: [975, 372] },
  ],
  roads: [
    { text: 'Fishermans Dr', at: [395, 74], phone: [350, 66] },
    { text: 'Klimmek Rd', at: [232, 318], turn: -61 },
    { text: 'Palmer Rd', at: [330, 464], phone: [296, 476] },
    { text: 'Deeter Rd', at: [456, 330], turn: -90 },
    { text: 'Galloway Rd', at: [606, 546], turn: 68, phone: [670, 508] },
    { text: 'Park Rd', at: [960, 200] },
    { text: 'To Mio', at: [850, 34] },
    { text: 'East Branch Big Creek', at: [846, 632], turn: 78, phone: [858, 596] },
    { text: 'Shore-to-Shore Trail', at: [1050, 592], phone: [1044, 590] },
  ],
  small: [
    { text: 'Royce Ave', at: [502, 380], turn: -90 },
    { text: 'Goddard Dr', at: [531, 264], turn: -90 },
    { text: 'Goddard Dr', at: [535, 396], turn: -90 },
    { text: 'Nancy St', at: [564, 390] },
    { text: 'Royce Haven', at: [626, 392], turn: -90 },
    { text: 'Alvin Ct', at: [659, 402], turn: -76 },
    { text: 'Forest Rd 3023', at: [704, 557] },
  ],
  signs: [
    { text: '72', at: [180, 178] },
    { text: '72', at: [726, 84] },
  ],
  places: [],
} satisfies Record<string, { text: string; at: [number, number]; turn?: number; phone?: [number, number] }[]>;
