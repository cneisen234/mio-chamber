// The Dining page: page 14 of the chamber's printed visitors guide, every place on it.
// Names, addresses and phone numbers are as printed, except on the one marked "Printed:". There the place's own
// details are different, and Chris asked for whichever could be verified (2026-12-22). The rest matched the place's
// own page or Google's listing that day. Phones and streets are written one way.
//
// The guide prints no websites or emails for these. Chris asked for them (2026-12-22), so each place was looked up
// that day, and every website was opened and matched to the place. An email is from the place's own website unless a
// comment says otherwise. Left off:
// - Ma Deeter's, ma-deeters.com: wouldn't open for Claude (it kept redirecting), so it stays off until Chris opens it.
// - Mio Pizza Shop, miopizzashop.com: only says "coming soon".
// - Ellie's 12 Tables, The Lunchbox, McKinley Tavern, Mio Saloon and Paddle Inn: none found.

import type { ListingGroup } from "@/components/Listings";

export const dining: (ListingGroup & { id: string })[] = [
  {
    heading: "Mio",
    id: "mio",
    items: [
      {
        name: "Daily Grind",
        address: "512 S. Morenci Ave., Mio",
        phone: "(989) 826-9089",
        email: "thedailygrind18@gmail.com", // Its Facebook page
      },
      { name: "Ellie's 12 Tables", address: "611 S. Morenci Ave., Mio", phone: "(989) 826-6566" },
      {
        name: "McDonald's",
        address: "503 N. Morenci Ave., Mio",
        phone: "(989) 826-8418",
        website: "https://www.mcdonalds.com/us/en-us/location/MI/MIO/503-MORENCI-AVE/15600.html",
      },
      { name: "Mio Pizza Shop", address: "421 S. Morenci Ave., Mio", phone: "(989) 826-5746" },
      { name: "Mio Saloon", address: "106 Morenci Ave., Mio", phone: "(989) 826-6006" },
      { name: "Paddle Inn", address: "253 S. Mt. Tom Rd., Mio", phone: "(989) 826-6373" },
      {
        name: "The River House",
        address: "412 Morenci Ave., Mio",
        phone: "(989) 346-0066",
        website: "https://theriverhousemio.com",
        email: "info@theriverhousemio.com",
      },
    ],
  },
  {
    heading: "Luzerne",
    id: "luzerne",
    items: [
      {
        name: "Luzerne Express",
        address: "3535 Park Rd., Luzerne",
        phone: "(989) 826-5533",
        // The store and the campground share one website
        website: "https://luzerneexpresscampground.com",
        email: "luzerneexpress@yahoo.com",
      },
      { name: "Ma Deeter's", address: "2262 Deeter Rd., Luzerne", phone: "(989) 826-1013" },
    ],
  },
  {
    heading: "McKinley",
    id: "mckinley",
    items: [
      {
        // Printed: DJ's Scenic Bar & Restaurant, with no phone number. Google has this name and number at the same
        // address, and links to the tavern's own Facebook page.
        name: "McKinley Tavern",
        address: "4700 McKinley Rd., McKinley",
        phone: "(989) 848-5431",
      },
    ],
  },
  {
    heading: "Curran",
    id: "curran",
    items: [{ name: "The Lunchbox", address: "7095 W. M-72, Curran", phone: "(989) 848-7290" }],
  },
  {
    heading: "Lewiston",
    id: "lewiston",
    items: [
      {
        name: "Garland Resort",
        address: "4700 N. Red Oak Rd., Lewiston",
        phone: "(989) 786-2211",
        // Its page on where to eat there
        website: "https://golfgarland.com/dining/",
        email: "info@golfgarland.com",
      },
    ],
  },
];
