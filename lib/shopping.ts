// The Shopping page: page 13 of the chamber's printed visitors guide, every shop on it.
// Names, addresses and phone numbers are as printed, except on the five marked "Printed:". There the shop's own
// details are different, and Chris asked for whichever could be verified (2026-12-22). Phones and streets are
// written one way.
// The guide prints one alphabetical list; here it's by town, like Dining.
//
// The guide prints no websites or emails for these shops. Chris asked for them (2026-12-22), so each shop was
// looked up that day, and every website was opened and matched to the shop. Chris opened the three on
// justplainbusiness.com himself, because it turns away automated browsers.
// An email is from the shop's own website unless a comment says otherwise. Left off:
// - The Bakery: the site on its unofficial Facebook page, ilovethebakery.com, is a different bakery in New York.
// - Fairview Berry & Flower Farm, fairviewberryandflowerfarm.com, and Parmalee, parmalee.net: gone.
// - Gray Barn Wax Company, graybarncandle.com: expired.
// - Mio Parts City, partscityauto.com/store/386: dead. Chris opened it himself.
// - Radisovich Farms, radisovichfarms.com: the address is up for sale.
// - Sensenig's Repair, sensenigsrepair.com: a different shop, in Pennsylvania.
// - Highland Lumber, Tom's Mug & Jug, The Dusty Rose and Mr. Bill's: none found.

import type { ListingGroup } from "@/components/Listings";

export const shopping: (ListingGroup & { id: string })[] = [
  {
    heading: "Mio",
    id: "mio",
    items: [
      {
        name: "AuSable River Outfitters",
        address: "225 6th St., Mio",
        phone: "(989) 826-6900",
        website: "https://www.ausableriveroutfitters.com",
        email: "brian@ausableriveroutfitters.com", // The contact on its Facebook page; also on its website
      },
      { name: "The Bakery", address: "22 N. Camp Ten Rd., Mio", phone: "(989) 826-6294" },
      {
        name: "Blue Collar Clothing",
        address: "200 S. Morenci Ave., Mio",
        phone: "(989) 826-8181",
        website: "https://bluecollarclothing.com",
        email: "orders@bluecollarclothingco.com",
      },
      {
        name: "Country Corners Bulk Food",
        address: "1284 W. Kittle Rd., Mio",
        phone: "(989) 826-6063",
        // Its page on Just Plain Business, the website on its Google listing
        website: "https://justplainbusiness.com/country-corner-bulk-foods/",
      },
      {
        name: "Country Feed Supply",
        address: "389 W. Kittle Rd., Mio",
        phone: "(989) 826-2305",
        // Its page on Just Plain Business, the website on its Google listing
        website: "https://justplainbusiness.com/country-feed-supply/",
      },
      {
        name: "Farmers Kitchen & Creamery",
        address: "50 W. Kittle Rd., Mio",
        phone: "(989) 826-8368",
        website: "https://www.thefarmerscreamery.com",
      },
      {
        name: "Gray Barn Wax Company",
        address: "1970 N. Galbraith Rd., Mio",
        phone: "(248) 762-2179",
        email: "graybarnhome@gmail.com", // Its Facebook page
      },
      { name: "Highland Lumber", address: "693 E. Kittle Rd., Mio", phone: "(989) 848-8000" },
      {
        name: "Klimmek Sales & Service",
        address: "1183 Mapes Rd., Mio",
        phone: "(989) 826-3695",
        website: "https://www.klimmeksales.com",
        email: "info@klimmeksales.com",
      },
      {
        name: "Let's Talk Auction",
        address: "1491 Perry Creek Rd., Mio",
        phone: "(989) 848-5158",
        website: "https://www.letstalkauction.com",
        email: "letstalkauction@yahoo.com",
      },
      {
        // Printed: Auto Value, 508 Morenci Rd., (989) 926-3800. The store changed its name. Its Facebook page and
        // Google both have it this way, and the member list already had the new name.
        name: "Mio Parts City",
        address: "508 S. Morenci Ave., Mio",
        phone: "(989) 826-3237",
      },
      {
        name: "Northern Power Sports",
        address: "30 E. Kneeland Rd., Mio",
        phone: "(989) 826-3388",
        website: "https://www.northernpowersportsofmio.com",
        email: "holdeshaw@hotmail.com", // Its Facebook page
      },
      {
        name: "Northstar Storage Barns",
        address: "398 N. Mt. Tom Rd., Mio", // Printed: 398 S. Google and the BBB both say N.
        phone: "(989) 826-1000",
        // Where its own northstarstoragebarnsmio.com goes
        website: "https://justplainbusiness.com/north-star-storage-barns/",
      },
      { name: "Radisovich Farms", address: "2586 Stitt Rd., Mio", phone: "(989) 826-6530" },
      {
        name: "Sensenig's Repair",
        address: "432 E. Kittle Rd., Mio",
        phone: "(989) 848-8346",
        // Google doesn't know it by name
        destination: "432 E. Kittle Rd., Mio, MI 48647",
      },
      { name: "Tom's Mug & Jug", address: "2 N. Mt. Tom Rd., Mio", phone: "(989) 826-5731" },
      {
        name: "The Warehouse Appliances",
        address: "205 W. 9th St., Mio",
        phone: "(989) 826-5100",
        website: "https://www.thewarehouseinmio.com",
        email: "thewarehouse.mio@gmail.com",
      },
      {
        name: "WoodHaven Log and Lumber",
        address: "1284 S. Mapes Rd., Mio",
        phone: "(888) 988-7463",
        website: "https://www.woodhavenlog.com",
      },
    ],
  },
  {
    heading: "Fairview",
    id: "fairview",
    items: [
      {
        name: "The Dusty Rose Clothing Resale",
        address: "2051 E. Miller Rd., Fairview",
        phone: "(989) 390-9928",
        // Google can't place it by name
        destination: "2051 E. Miller Rd., Fairview, MI 48621",
      },
      {
        name: "Fairview Berry & Flower Farm",
        address: "3788 Mast Rd., Fairview",
        phone: "(989) 745-1037",
        email: "fairviewberrynflower@gmail.com", // Its listing on michigan.org, the state's travel site
      },
      {
        name: "Fairview Food Market",
        address: "1508 N. Abbe Rd., Fairview",
        phone: "(989) 848-2820",
        website: "https://www.fairviewfoodmarket.com",
      },
      {
        name: "Fairview Hardware",
        address: "1509 N. Abbe Rd., Fairview", // Printed: 1511. Its own website says 1509.
        phone: "(989) 848-2700",
        // Where its own fairviewhardware.com goes
        website: "https://www.doitbest.com/fairview-hardware-supply/",
        email: "customerservice@fairviewhardware.com", // Its Facebook page
      },
      {
        name: "Family Bookshelf",
        address: "1511 N. Abbe Rd., Fairview", // Printed: 1510. Its own Facebook page and Google say 1511.
        phone: "(989) 848-5400",
        email: "familybookshelf2@gmail.com", // Its Facebook page
      },
      {
        // Printed: Mr. Bill's Grocery, (989) 848-2300, a number still on GasBuddy. Its own Facebook page and Google
        // both have this name and number (Chris, 2026-12-22).
        name: "Mr. Bill's Market",
        address: "1989 E. Miller Rd., Fairview",
        phone: "(989) 406-0031",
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
        // The store and the campground share one website, and it's the one on the store's Facebook page
        website: "https://luzerneexpresscampground.com",
        email: "luzerneexpress@yahoo.com",
      },
      {
        name: "Luzerne Hardware",
        address: "2244 Deeter Rd., Luzerne",
        phone: "(989) 826-8050",
        // Its page on Do it Best, the website on its Google listing and Facebook page
        website: "https://www.doitbest.com/luzerne-hardware/",
        email: "luzernehardwaremi@gmail.com", // Its Facebook page
      },
    ],
  },
  {
    heading: "Comins",
    id: "comins",
    items: [
      {
        name: "The Woodworkers Shoppe",
        address: "3308 N. Abbe Rd., Comins",
        phone: "(989) 848-5408",
        website: "https://www.woodworkersshoppe.com",
        email: "sales@woodworkersshoppe.com",
      },
    ],
  },
  {
    heading: "Lewiston",
    id: "lewiston",
    items: [
      {
        name: "Parmalee Trading Post",
        address: "78 N. Red Oak Rd., Lewiston",
        phone: "(989) 826-3543",
        email: "parmaleecanoes@gmail.com", // Its Facebook page
      },
    ],
  },
];
