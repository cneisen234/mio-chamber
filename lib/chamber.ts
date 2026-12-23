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
  // With "www", because the live site forwards the plain address there.
  siteUrl: "https://www.oscodacountychamber.com",

  // Listed on the chamber's Facebook page and on its November 2026 parade flyer.
  phone: "(989) 826-3331",
  phoneHref: "tel:+19898263331",

  // The chamber's new inbox, confirmed working December 2026.
  email: "info@oscodacountychamber.com",
  emailHref: "mailto:info@oscodacountychamber.com",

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
// Trimmed on 2026-12-22 (Chris): only a business or event that's in the chamber's
// printed visitors guide stays, plus the ones he kept by name: Soady Poppers,
// Kindling Digital, DeerCamp, Lands of Nostalgia, Mio Flea Market and Mio Family
// Dentistry. He also took off two that are in the guide: Mio Moose Lodge, which hosts
// events on its calendar, and H & R Block, which has an ad on page 12.
// Link rule: the business's own website if it has one, otherwise its Facebook
// page, otherwise no link. Every link below was opened on 2026-12-22.
export type Member = { name: string; url?: string; note?: string };
export type MemberCategory = { category: string; members: Member[] };

export const memberDirectory: MemberCategory[] = [
  {
    category: "Dining, Drinks & Grocery",
    members: [
      { name: "The River House Kitchen & Cocktails", url: "https://theriverhousemio.com/" },
      { name: "DeerCamp Mio Coffee", url: "https://www.facebook.com/DEERCAMPMIO/" },
      { name: "Soady Poppers", url: "https://www.soadypoppers.com/", note: "Fairview" },
      { name: "Fairview Food Market", url: "https://www.fairviewfoodmarket.com/", note: "Fairview" },
    ],
  },
  {
    category: "Outdoors, Recreation & Lodging",
    members: [
      { name: "AuSable River Outfitters", url: "https://www.ausableriveroutfitters.com/" },
      { name: "Hinchman Acres Resort", url: "https://hinchman.com/" },
      { name: "AuSable Valley Inn", url: "https://ausablevalleyinn.com/" },
      { name: "Shayne's Place Motel & Cabins", url: "https://www.shaynesplace.com/" },
    ],
  },
  {
    category: "Shops & Antiques",
    members: [
      { name: "Lands of Nostalgia", url: "https://www.landsofnostalgia.com/" },
      { name: "Mio Flea Market", url: "https://www.facebook.com/p/Mio-Flea-Market-100063602441237/" },
    ],
  },
  {
    category: "Services & Trades",
    members: [
      { name: "WoodHaven Log & Lumber", url: "https://www.woodhavenlog.com/" },
      { name: "Mio Parts City", url: "https://www.facebook.com/people/Mio-Parts-City/100054639871647/" },
    ],
  },
  {
    category: "Professional Services",
    members: [
      { name: "Mio Family Dentistry", url: "https://www.miofamilydentistry.com/" },
      { name: "Kindling Digital", url: "https://www.kindlingdigital.org/" },
    ],
  },
  {
    category: "Community & Civic",
    members: [
      { name: "Big Creek Township", url: "https://bigcreektownship.com/", note: "Luzerne" },
      { name: "Red, White & Blue Collar Festival", url: "https://www.facebook.com/redwhiteandbluecollarfestival/" },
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
