// Central source of truth for the Chamber of Commerce for Oscoda County.
// NOTE: confirm all facts with the chamber before launch — some details are
// pulled from public listings and their Facebook page.

export const chamber = {
  name: "Chamber of Commerce for Oscoda County",
  shortName: "Oscoda County Chamber",
  town: "Mio, Michigan",
  tagline: "Connect. Support. Grow.",
  blurb:
    "We're here for anyone visiting or living in Oscoda County — helping promote the businesses and events that make this place worth calling home.",

  phone: "(989) 826-3331",
  phoneHref: "tel:+19898263331",

  // Bot-resistant email is assembled at runtime — see components/EmailAddress.tsx
  emailUser: "chamber",
  emailDomain: "oscodacountymi.org",

  address: "201 S Morenci Ave",
  poBox: "P.O. Box 670",
  cityStateZip: "Mio, MI 48647",

  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Chamber+of+Commerce+for+Oscoda+County+201+S+Morenci+Ave+Mio+MI+48647",
  // Keyless embeddable map (works in an <iframe> without a Google API key)
  mapsEmbed:
    "https://www.google.com/maps?q=201+S+Morenci+Ave,+Mio,+MI+48647&output=embed",

  facebook: "https://www.facebook.com/p/Oscoda-County-Chamber-of-Commerce-100064939951837/",
  facebookLabel: "Oscoda County Chamber of Commerce",
} as const;

// ---- 2026 events (from the chamber's "2026 Events" flyer) ----
// Sorted chronologically. `month`/`day` drive the flyer-style date lozenge.
export type ChamberEvent = {
  month: string;
  day: string;
  title: string;
  location: string;
  note?: string;
  season: "Winter" | "Spring" | "Summer" | "Fall";
};

export const events2026: ChamberEvent[] = [
  {
    month: "FEB",
    day: "28",
    title: "Trivia Night",
    location: "Mio Community Center",
    season: "Winter",
  },
  {
    month: "JUL",
    day: "4",
    title: "4th of July Parade",
    location: "Downtown Mio",
    note: "Fireworks over Mio Pond at dusk",
    season: "Summer",
  },
  {
    month: "SEP",
    day: "4–7",
    title: "Labor Day Bash",
    location: "Luzerne",
    season: "Summer",
  },
  {
    month: "OCT",
    day: "31",
    title: "Trick-or-Treating in Mio",
    location: "Downtown Mio",
    note: "5:00 – 7:00 PM",
    season: "Fall",
  },
  {
    month: "NOV",
    day: "14",
    title: "Annual Chamber Wine Tasting",
    location: "Mio Community Center",
    season: "Fall",
  },
  {
    month: "NOV",
    day: "28",
    title: "Holiday Parade",
    location: "Downtown Mio",
    season: "Fall",
  },
  {
    month: "DEC",
    day: "31",
    title: "New Year's Eve Murder Mystery",
    location: "Moose Lodge",
    season: "Winter",
  },
];

// ---- The four pillars of the seal logo = the outdoor draw of Oscoda County ----
export type Pillar = {
  id: string;
  title: string;
  blurb: string;
  accentVar: string; // css var name for the accent color
};

export const pillars: Pillar[] = [
  {
    id: "river",
    title: "The AuSable River",
    blurb:
      "World-class paddling, floats, and trout fishing wind right through the county. Launch a kayak, cast a line, or just watch the water go by from Mio Pond.",
    accentVar: "var(--sky-deep)",
  },
  {
    id: "trails",
    title: "ORV & ATV Trails",
    blurb:
      "Hundreds of miles of trail thread the Huron National Forest. Ride out of town in the morning and be back for dinner — Mio is trail-town headquarters.",
    accentVar: "var(--green-deep)",
  },
  {
    id: "birding",
    title: "Kirtland's Warbler & Birding",
    blurb:
      "One of the rarest songbirds on Earth nests in our jack pines. Guided tours run each spring from the Mio Ranger District — birders travel the world to see it here.",
    accentVar: "var(--navy)",
  },
  {
    id: "hunting",
    title: "Hunting & the North Woods",
    blurb:
      "Deer camp is a way of life up here. Public land, big woods, and a whole season's worth of tradition — plus Amish country shops in Mio and Fairview.",
    accentVar: "var(--sky-deep)",
  },
];

// ---- Member directory ----
// A representative list drawn from the chamber's own event sponsors and known
// local businesses in Mio & Oscoda County. NOTE: verify membership status and
// add/remove businesses with the chamber before launch — this is a starting point.
export type MemberCategory = { category: string; members: string[] };

export const memberDirectory: MemberCategory[] = [
  {
    category: "Dining & Grocery",
    members: [
      "The RiverHouse",
      "AuSable River Restaurant",
      "Shayne's Place",
      "Fairview Food Market",
      "Soady Poppers",
      "Big Poppa's Kettle Corn",
    ],
  },
  {
    category: "Outdoors, Recreation & Lodging",
    members: [
      "AuSable River Outfitters",
      "Northern Sporting Goods",
      "Hinchman Acres Resort",
      "AuSable Valley Inn",
      "North Star Resort & Campground",
    ],
  },
  {
    category: "Shops & Antiques",
    members: [
      "Granny's Antiques",
      "Perry Creek Rustics",
      "Lands of Nostalgia",
      "Mio Flea Market",
    ],
  },
  {
    category: "Services & Trades",
    members: [
      "Woodhaven Log & Lumber",
      "Mio Parts City",
      "Mio Mini Storage",
      "Mio Squirt Scrub",
    ],
  },
  {
    category: "Professional & Financial",
    members: [
      "Mio State Wide Real Estate",
      "Kirtland Agency",
      "Mio Family Dentistry",
      "HPC Credit Union",
    ],
  },
  {
    category: "Community & Civic",
    members: [
      "Mio Lions Club",
      "Mio Moose Lodge",
      "Castle Mio — Women of the Moose",
    ],
  },
];

// ---- What the chamber does for members / businesses ----
export const memberBenefits = [
  {
    title: "We send people your way",
    body: "New neighbors and out-of-town visitors ask us where to go — and we point them to member businesses first.",
  },
  {
    title: "Featured on our Facebook",
    body: "Grand openings, new products, and milestones get celebrated to a following that actually lives and shops here.",
  },
  {
    title: "A seat at the table",
    body: "Help shape the events and initiatives that bring foot traffic downtown, from parades to the wine tasting.",
  },
  {
    title: "Stronger together",
    body: "A rising tide lifts every storefront. Membership keeps the whole county's business community connected.",
  },
];
