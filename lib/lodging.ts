// The Lodging & Campgrounds page: page 12 of the chamber's printed visitors guide, every place on it.
// Names, addresses, phone numbers and emails are as printed, except where noted on Gold Fox Lodge and
// Rainbow Resort. Phones are written one way, and the shorthand is spelled out ("Bedrms w/ Kitchens"). Two places
// are printed under both cabins and campgrounds, so they're in both here.
//
// Every website was opened on 2026-12-22. Three printed ones are left off:
// - Country Chalets, www.theenchantedforest.com/thecountrychalets: now an online gambling site. Never link it.
// - AuSable View Lodge, www.ausableviewlodge.com: the address no longer exists.
// - Lewiston Shady Acres, www.lewistonshadyacres.com: down. The campground now goes by Black Dog Base Camp,
//   but it stays under the guide's name until the chamber says otherwise (Chris, 2026-12-22).
// The guide prints no website for Shayne's Place or Luzerne Express. Chris had theirs added (2026-12-22). The
// campground's email is from its own website.

import type { Listing, ListingGroup } from "@/components/Listings";

const shadyAcres: Listing = {
  name: "Lewiston Shady Acres",
  address: "4329 N. Red Oak Rd., Lewiston",
  phone: "(989) 786-3000",
  secondPhone: "(800) 357-2494",
  note: "Campground and cottages",
};

const pineAcres: Listing = {
  name: "Mio Pine Acres",
  address: "1215 W. 8th St., Mio",
  phone: "(989) 826-5590",
  // The printed www.miopineacres.com doesn't load; the same address without the www forwards here
  website: "https://www.miopineacrescampground.com",
  note: "Campground and cabins. One 2-bedroom cabin, four 1-bedroom cabins, an efficiency and a camping cabin. 40 campsites with water and electric.",
};

export const lodging: (ListingGroup & { id: string })[] = [
  {
    heading: "Hotels & Motels",
    id: "hotels-motels",
    items: [
      {
        name: "AuSable Valley Inn",
        address: "515 Lockwood Lane, Mio",
        phone: "(989) 826-1737",
        website: "https://ausablevalleyinn.com",
        email: "reservations@ausablevalleyinn.com",
      },
      {
        name: "Garland Resort",
        address: "4700 N. Red Oak Rd., Lewiston",
        phone: "(989) 786-2211",
        // Where the printed www.garlandusa.com goes now
        website: "https://golfgarland.com",
        note: "Call for reservations",
      },
      { name: "Holiday MotoR-In", address: "11 N. Mt. Tom Road, Mio", phone: "(989) 826-3743" },
      { name: "Mio Motel", address: "415 N. Morenci Ave., Mio", phone: "(989) 826-3248" },
      {
        name: "Northern View Motel",
        address: "75 E. Cherry Creek Rd., Mio",
        phone: "(989) 826-3830",
        email: "northernviewmotel1@yahoo.com",
        note: "6 rooms",
      },
      {
        name: "Pinewood Motel",
        address: "142 S. Mt. Tom Road, Mio",
        phone: "(989) 826-3137",
        email: "pinewoodmotel1@yahoo.com",
        note: "7 rooms, suites and kitchenettes",
      },
    ],
  },
  {
    heading: "Cabin Rentals",
    id: "cabin-rentals",
    items: [
      {
        name: "AuSable View Lodge",
        address: "649 W. 12th St., Mio",
        phone: "(989) 826-6156",
        note: "Sleeps up to 28 guests",
        // Asked for by name, Google answers with the AuSable Valley Inn
        destination: "649 W. 12th St., Mio, MI 48647",
      },
      {
        name: "Cherry Creek Farm Inc.",
        address: "524 W. Miller Rd., Mio",
        phone: "(989) 848-5411",
        website: "https://www.cherrycreekfarm.com",
        note: "Hunting and nature preserve. One cabin for 4 to 6 people, one for 6 to 9, and a main lodge for up to 12.",
      },
      // No street address is printed for the two Fox lodges, but Google knows both by name
      { name: "Copper Fox Lodge", address: "Luzerne", phone: "(703) 964-7533", website: "https://www.copperfoxlodge.com" },
      {
        name: "Country Chalets",
        address: "552 W. Kittle Rd., Mio",
        phone: "(989) 826-3575",
        email: "countrychalets@yahoo.com",
        note: "Two 3-bedroom cabins with kitchens",
        // Asked for by name, Google answers with a different business in Fairview
        destination: "552 W. Kittle Rd., Mio, MI 48647",
      },
      {
        name: "Gold Fox Lodge",
        address: "Luzerne",
        // The number on its own website, then the printed one, which is also Copper Fox's. Chris: list both.
        phone: "(419) 672-8797",
        secondPhone: "(703) 964-7533",
        website: "https://goldfoxlodge.com",
      },
      {
        name: "Hinchman Acres",
        address: "702 M-33, Mio",
        phone: "(989) 826-3267",
        secondPhone: "(800) 438-0203",
        website: "https://hinchman.com",
        email: "info@hinchman.com",
        note: "Resort and canoe rental. 13 cottages with 1, 2 or 3 bedrooms, kitchens and fireplaces.",
      },
      shadyAcres,
      pineAcres,
      {
        // From its own website, which differs from the guide (Chris, 2026-12-22). Printed: 11 cabins with
        // fireplaces, info@rainbowresortmio.com and a second number, (800) 737-4133.
        name: "Rainbow Resort",
        address: "731 Camp Ten Rd., Mio",
        phone: "(989) 826-3423",
        website: "https://www.rainbowresortmio.com",
        email: "rainbowresortmio2017@gmail.com",
        note: "7 cabins with basic cookware and linens",
      },
      {
        name: "Shayne's Place",
        address: "320 S. Morenci Ave., Mio",
        phone: "(989) 933-9069",
        website: "https://www.shaynesplace.com",
      },
    ],
  },
  {
    heading: "Campgrounds",
    id: "campgrounds",
    items: [
      shadyAcres,
      {
        // No phone number is printed for this one
        name: "Luzerne Campground",
        address: "260 Deeter Road, Luzerne",
        note: "13 sites, some with electric",
        // The street number lands on a house nearby. This lands in the campground.
        destination: "Luzerne Park, Luzerne, MI 48636",
      },
      {
        name: "Luzerne Express",
        address: "3535 Park Rd., Luzerne",
        phone: "(989) 826-8256",
        website: "https://luzerneexpresscampground.com",
        email: "luzerneexpress@yahoo.com",
        note: "Campground and RV. 82 large wooded sites, all with access to water and electric hook-ups. Year-round sites available.",
        destination: "Luzerne Express Campground, 3535 Park Rd., Luzerne, MI 48636",
      },
      pineAcres,
      {
        name: "Oscoda County Park",
        address: "1110 Jay Smith Dr., Mio",
        phone: "(989) 826-5114",
        note: "Open April 1 to December 1. 65 modern sites and 87 rustic sites.",
      },
      {
        name: "Parmalee Bridge State Forest Campground",
        address: "Five miles north of Luzerne on County Road 489",
        phone: "(989) 473-2258",
        note: "7 sites",
        destination: "Parmalee Bridge State Forest Campground, Luzerne, MI 48636",
      },
    ],
  },
];
