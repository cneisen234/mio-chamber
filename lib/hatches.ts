// The Super Hatches page: page 16 of the chamber's printed visitors guide, every hatch on it.
// Names, dates and sizes are as printed. `from` and `to` place the bar on the chart:
// 4 is the start of April, 4.33 is mid April, 4.67 is late April, 5 is the start of May.

export type Hatch = { name: string; latin: string; when: string; from: number; to: number; size: string };
export type HatchGroup = { heading: string; hatches: Hatch[] };

/** The chart runs from the start of April to the end of September */
export const chartMonths = ["Apr", "May", "Jun", "Jul", "Aug", "Sep"];
export const chartStart = 4;

export const hatchGroups: HatchGroup[] = [
  {
    heading: "Mayflies",
    hatches: [
      { name: "Blue-Winged Olive", latin: "Baetis vagans", when: "Late April through May", from: 4.67, to: 6, size: "18-20" },
      { name: "Mahogany", latin: "Paraleptophlebia adoptiva", when: "May", from: 5, to: 6, size: "16" },
      { name: "Hendrickson", latin: "Ephemerella subvaria", when: "Late April, May", from: 4.67, to: 6, size: "12-14" },
      { name: "Sulphur", latin: "Ephemerella invaria", when: "Late May", from: 5.67, to: 6, size: "14" },
      { name: "Sulphur", latin: "Ephemerella dorothea", when: "Late May to early June", from: 5.67, to: 6.33, size: "16-18" },
      { name: "Gray Drake", latin: "Siphlonurus rapidus", when: "Late May to early June", from: 5.67, to: 6.33, size: "12" },
      { name: "Brown Drake", latin: "Ephemera simulans", when: "Early June", from: 6, to: 6.33, size: "10" },
      { name: "Hex", latin: "Hexagenia limbata", when: "Mid to late June", from: 6.33, to: 7, size: "6" },
      { name: "Light Cahill", latin: "Stenacron", when: "July and August", from: 7, to: 9, size: "12-14" },
      { name: "Blue-Winged Olive", latin: "Ephemera lata", when: "July and August", from: 7, to: 9, size: "16" },
      { name: "Trico", latin: "Tricorythodes stygiatus", when: "August, early September", from: 8, to: 9.33, size: "24" },
      { name: "White Fly", latin: "Ephoron leukon", when: "Mid August to September", from: 8.33, to: 10, size: "14" },
    ],
  },
  {
    heading: "Caddis",
    hatches: [
      { name: "Little Black Caddis", latin: "Chimarra aterrima", when: "Late April, early May", from: 4.67, to: 5.33, size: "18" },
      { name: "Popcorn Caddis", latin: "Nectopsyche", when: "June, July", from: 6, to: 8, size: "14-16" },
      { name: "Rusty Caddis", latin: "Ptilostomis", when: "June, July", from: 6, to: 8, size: "8-10" },
      { name: "Gray Caddis", latin: "Brachycentridae", when: "May, June", from: 5, to: 7, size: "14" },
      { name: "Brown Caddis", latin: "Pycropsyche", when: "August, September", from: 8, to: 10, size: "10-12" },
    ],
  },
  {
    heading: "Stoneflies",
    hatches: [
      { name: "Giant Black", latin: "Pteronarcys dorsata", when: "June, July", from: 6, to: 8, size: "4" },
      { name: "Brown Stonefly", latin: "Isoperla signata", when: "May", from: 5, to: 6, size: "10" },
      { name: "Yellow Sally", latin: "Isoperla biliniata", when: "June, July", from: 6, to: 8, size: "14" },
    ],
  },
];
