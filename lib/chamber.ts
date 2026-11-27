// Central source of truth for the Chamber of Commerce for Oscoda County.
//
// Contact details verified November 2026.

export const chamber = {
  name: "Chamber of Commerce for Oscoda County",
  shortName: "Oscoda County Chamber",
  town: "Mio, Michigan",
  tagline: "Connect. Support. Grow.",
  blurb:
    "We're here for anyone visiting or living in Oscoda County — helping promote the businesses and events that make this place worth calling home.",

  // Production domain — used for metadata, canonical URLs, sitemap & robots.
  siteUrl: "https://oscodacountychamber.com",

  // Listed on the chamber's Facebook page and on its November 2026 parade flyer.
  phone: "(989) 826-3331",
  phoneHref: "tel:+19898263331",

  address: "201 S Morenci Ave",
  poBox: "P.O. Box 670",
  cityStateZip: "Mio, MI 48647",

  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Chamber+of+Commerce+for+Oscoda+County+201+S+Morenci+Ave+Mio+MI+48647",
  // Keyless embeddable map (works in an <iframe> without a Google API key)
  mapsEmbed:
    "https://www.google.com/maps?q=Chamber+of+Commerce+for+Oscoda+County,+201+S+Morenci+Ave,+Mio,+MI+48647&output=embed",

  facebook: "https://www.facebook.com/100064939951837",
  facebookLabel: "Oscoda County Chamber of Commerce",
} as const;

// ---- Upcoming events ----
// `date` is the event day (YYYY-MM-DD). Pages hide an event once its day has
// passed, so keep this list in date order and add new events as they're set.
export type ChamberEvent = {
  date: string;
  title: string;
  location: string;
  note?: string;
};

export const upcomingEvents: ChamberEvent[] = [
  {
    date: "2026-11-28",
    title: "Oscoda County Light Parade",
    location: "Downtown Mio",
    note: "Parade at 6:00 PM, Santa at the Chamber 4:00 to 5:30 PM",
  },
  {
    date: "2027-01-16",
    title: "Puzzle Palooza",
    location: "305 E 9th St, Mio",
    note: "5:30 PM",
  },
];

/** Events whose day hasn't passed yet (evaluated in Michigan time). */
export function getUpcomingEvents(now: Date = new Date()): ChamberEvent[] {
  const today = now.toLocaleDateString("en-CA", { timeZone: "America/Detroit" }); // YYYY-MM-DD
  return upcomingEvents.filter((e) => e.date >= today);
}

/** Month + day for the flyer-style date lozenge. */
export function eventDateParts(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const month = new Date(Date.UTC(y, m - 1, d))
    .toLocaleDateString("en-US", { month: "short", timeZone: "UTC" })
    .toUpperCase();
  return { month, day: String(d) };
}

// ---- Community photos (Home + About) ----
export const communityPhotos = [
  { src: "/photos/parade-wagon.webp", alt: "A horse-drawn wagon covered in holiday lights in a nighttime parade" },
  { src: "/photos/community-hall.webp", alt: "A full room of people seated at tables in a community hall" },
  { src: "/photos/grazing-table.webp", alt: "A long grazing table of meats, cheeses, crackers and vegetables" },
  { src: "/photos/gift-baskets.webp", alt: "Wrapped gift baskets lined up on a table under paper lanterns" },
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
      "Paddling, floats, and trout fishing wind right through the county. Launch a kayak, cast a line, or just watch the water go by from Mio Pond.",
    accentVar: "var(--sky-deep)",
  },
  {
    id: "trails",
    title: "ORV & ATV Trails",
    blurb:
      "Hundreds of miles of trail thread the Huron National Forest, with ORV routes running right out of Mio.",
    accentVar: "var(--green-deep)",
  },
  {
    id: "birding",
    title: "Kirtland's Warbler & Birding",
    blurb:
      "One of the rarest songbirds in North America nests in our jack pines. The Mio Ranger District runs guided tours to find it.",
    accentVar: "var(--navy)",
  },
  {
    id: "hunting",
    title: "Hunting & the North Woods",
    blurb:
      "Public land and big woods for deer season, plus Amish country shops in Mio and Fairview.",
    accentVar: "var(--sky-deep)",
  },
];

// ---- Member directory ----
// Members, sponsors & supporters. Sources: the chamber's 2026 Facebook posts
// (4th of July fireworks sponsor thank-you, Halloween thank-you, grand-opening
// shout-outs) plus the businesses on the original chamber listing.
// Link rule: the business's own website if it has one, otherwise its Facebook
// page, otherwise no link. Every link below was opened and confirmed in Nov 2026.
export type Member = { name: string; url?: string; note?: string };
export type MemberCategory = { category: string; members: Member[] };

export const memberDirectory: MemberCategory[] = [
  {
    category: "Dining, Drinks & Grocery",
    members: [
      { name: "The River House Kitchen & Cocktails", url: "https://theriverhousemio.com/" },
      { name: "AuSable River Restaurant", url: "https://www.facebook.com/p/AuSable-River-Restaurant-100051290900890/" },
      { name: "DeerCamp Mio Coffee", url: "https://www.facebook.com/DEERCAMPMIO/" },
      { name: "Soady Poppers", url: "https://www.soadypoppers.com/", note: "Fairview" },
      { name: "Big Poppa's Kettle Corn", url: "https://www.soadypoppers.com/big-poppas", note: "Fairview" },
      { name: "Fairview Food Market", url: "https://www.fairviewfoodmarket.com/", note: "Fairview" },
      { name: "Family Fare", url: "https://www.shopfamilyfare.com/" },
    ],
  },
  {
    category: "Outdoors, Recreation & Lodging",
    members: [
      { name: "AuSable River Outfitters", url: "https://www.ausableriveroutfitters.com/" },
      { name: "Northern Sporting Goods" },
      { name: "Hinchman Acres Resort", url: "https://hinchman.com/" },
      { name: "AuSable Valley Inn", url: "https://ausablevalleyinn.com/" },
      { name: "North Star Resort & Campground", url: "https://northstarresort.wixsite.com/funupnorth" },
      { name: "Shayne's Place Motel & Cabins", url: "https://www.shaynesplace.com/" },
    ],
  },
  {
    category: "Shops & Antiques",
    members: [
      { name: "Granny's Antiques" },
      { name: "Perry Creek Rustics", url: "https://www.facebook.com/PerryCreekWoodworkingRusticSlabTables/" },
      { name: "Lands of Nostalgia", url: "https://www.landsofnostalgia.com/" },
      { name: "Mio Flea Market", url: "https://www.facebook.com/p/Mio-Flea-Market-100063602441237/" },
    ],
  },
  {
    category: "Services & Trades",
    members: [
      { name: "WoodHaven Log & Lumber", url: "https://www.woodhavenlog.com/" },
      { name: "Mio Parts City", url: "https://www.partscityauto.com/store/386" },
      { name: "Mio Mini Storage", url: "https://www.mioministorage.com/" },
      { name: "Squirt N Scrub", url: "https://www.facebook.com/squirt.scrub/" },
      { name: "Sit & Spin", url: "https://www.facebook.com/pages/Sit-Spin/170457842968656/" },
      { name: "The Cutting Castle", url: "https://www.facebook.com/p/The-Cutting-Castle-100063545412554/" },
    ],
  },
  {
    category: "Professional & Financial",
    members: [
      {
        name: "H & R Block of Mio",
        url: "https://www.hrblock.com/tax-offices/local/michigan-tax-preparation/mio-tax-professionals/",
      },
      { name: "State Wide Real Estate of Mio", url: "https://statewidemio.com/" },
      { name: "The Kirtland Agency", url: "https://www.kirtlandagency.com/" },
      { name: "Mio Family Dentistry", url: "https://www.miofamilydentistry.com/" },
      { name: "HPC Credit Union", url: "https://hpccu.com/" },
      { name: "Kindling Digital", url: "https://www.kindlingdigital.org/" },
    ],
  },
  {
    category: "Community & Civic",
    members: [
      { name: "Mio Lions Club", url: "https://e-clubhouse.org/sites/mio/" },
      { name: "Mio Moose Lodge #1035", url: "https://www.mooseintl.org/location/1035-mio/" },
      { name: "Mio Women of the Moose" },
      { name: "Big Creek Township", url: "https://bigcreektownship.com/", note: "Luzerne" },
      { name: "Red, White & Blue Collar Festival", url: "https://www.facebook.com/redwhiteandbluecollarfestival/" },
      { name: "Redrum Motorcycle Club — AuSable Valley", url: "https://redrummc.com/" },
    ],
  },
];

// ---- What the chamber does for members / businesses ----
export const memberBenefits = [
  {
    title: "We send people your way",
    body: "New neighbors and out-of-town visitors ask us where to go, and we point them to member businesses.",
  },
  {
    title: "Featured on our Facebook",
    body: "We celebrate member grand openings and milestones on our Facebook page, followed by more than 2,000 people.",
  },
  {
    title: "A seat at the table",
    body: "Help shape the events and initiatives that bring foot traffic downtown, from parades to the wine tasting.",
  },
  {
    title: "Stronger together",
    body: "Membership keeps the whole county's business community connected.",
  },
];
