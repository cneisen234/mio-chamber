// The events with their own page, at /events/<slug>. The dates, place and name come
// from lib/calendar.ts; this is the rest. Only what the chamber's guide says, trimmed.

export type EventPage = {
  slug: string;
  /** When it happens every year, in the guide's words */
  when: string;
  intro: string;
  /** Left out until there's a real one we can use; the date takes its place */
  photo?: {
    src: string;
    alt: string;
    position?: string;
    /** The subject sits at the bottom: square on phones, and the banner covers less of it */
    low?: boolean;
    credit?: { name: string; href: string };
  };
  directions: string;
  /** What the directions button says, when it isn't simply the way to the event */
  directionsLabel?: string;
  details: { title: string; text: string }[];
  quote?: { text: string; by: string };
  /** Where to find out more: a website, or the people to contact */
  more: {
    text: string;
    link?: { label: string; href: string };
    contacts?: { name: string; phone: string; email: string }[];
  };
};

export const eventPages: EventPage[] = [
  {
    // Page 2 of the guide. Its "this year", "new" and "inaugural" are left out, because
    // the page stays up every year.
    slug: "red-white-blue-collar-festival",
    when: "The second full weekend of June",
    intro: "Two days in downtown Mio celebrating community spirit, hard work, and American pride.",
    // The place, not the festival. Photo: Notorious4life, CC0 (no credit needed)
    photo: {
      src: "/photos/guide/downtown-mio.webp",
      alt: "Shops along the main street in downtown Mio",
      position: "50% 62%",
    },
    // The guide only says "downtown Mio", so this is the main crossroads downtown.
    // Searching Google for "Downtown Mio" gives the whole town.
    directions: "https://www.google.com/maps/dir/?api=1&destination=Morenci+Ave+%26+8th+St,+Mio,+MI+48647",
    details: [
      {
        title: "For the kids",
        text: "Carnival rides, bounce houses, a rock climbing wall, bungee jumping, and clown and magic shows. All children's activities are $10 per day.",
      },
      { title: "Lumberjack show", text: "Skilled professionals in action-packed challenges." },
      { title: "Music and dance", text: "Live entertainment throughout the event." },
      { title: "Food trucks", text: "A variety of food trucks will be on site." },
      { title: "For adults", text: "A corn hole tournament and a beer tent." },
      {
        title: "Red, White & Blue Collar Market",
        text: "The market and vendors are open both Friday and Saturday. The market replaces the traditional car show.",
      },
    ],
    more: {
      text: "For the latest updates and more information, visit the festival on Facebook.",
      link: { label: "Festival Facebook page", href: "https://www.facebook.com/redwhiteandbluecollarfestival/" },
    },
  },
  {
    // Page 3 of the guide. "Entering its third decade" is left out, because the page stays
    // up every year.
    slug: "noreastr-music-art-festival",
    when: "The second weekend in June",
    intro: "Three days of nonstop music, art, dancing, food, camping, jamming, and some of the best pickin' sessions you'll find anywhere in Michigan.",
    // The guide says "Oscoda County Fairgrounds"; the address is from noreastrfest.org
    directions: "https://www.google.com/maps/dir/?api=1&destination=Oscoda+County+Fairgrounds,+1889+Caldwell+Rd,+Mio,+MI+48647",
    details: [
      {
        title: "Music on three stages",
        text: "Blues, bluegrass, folk, country, Celtic, old-time, jam bands, new age, and rock from morning 'til night, from national headliners to beloved Michigan talent.",
      },
      { title: "Main Stage", text: "Under shady trees, near the food trucks, art vendors, restrooms, and campsites." },
      { title: "Parlor Stage", text: "Cozy and indoors, attached to an eatery." },
      { title: "Barn Stage", text: "Everything from dances and songwriting for kids to full band performances." },
      {
        title: "Juried art fair",
        text: "Handcrafted work by local artisans: woodwork, stone, glass, jewelry, basketry, photography, fiber art, and classic tie-dye.",
      },
      { title: "Workshops", text: "Held around the fairgrounds all weekend, for musicians of all levels." },
      {
        title: "For the kids",
        text: "A youth program and Children's Craft Barn, with instrument giveaways and interactive activities.",
      },
      {
        title: "Camping",
        text: "Rustic and RV-friendly sites, with clean restrooms, hot showers, and plenty of shady or sunny spots. After-hours jamming is encouraged, but quiet corners are available too.",
      },
    ],
    more: {
      text: "Nor-East'r is a family-friendly festival. For more information, visit its website.",
      link: { label: "Festival website", href: "https://noreastrfest.org" },
    },
  },
  {
    // Page 4 of the guide. The race runs through three counties, so the directions go to the
    // guide's Mio landmark, Mio Dam.
    slug: "ausable-river-canoe-marathon",
    when: "The last full weekend of July",
    intro: "Known as one of the most challenging canoe races in the world: 120 miles, with more than 50 of them paddled at night.",
    // Free to use with this credit
    photo: {
      src: "/photos/guide/canoe-marathon.webp",
      alt: "Three canoes racing close together on dark water at night",
      position: "50% 100%",
      low: true,
      credit: { name: "Mark Bialek", href: "https://www.markbialek.com" },
    },
    directions: "https://www.google.com/maps/dir/?api=1&destination=Mio+Dam,+Mio,+MI+48647",
    directionsLabel: "Directions to Mio Dam",
    details: [
      {
        title: "Start and finish",
        text: "The race begins in Grayling at 9 p.m. on Saturday and ends Sunday in Oscoda. Teams pass through the Mio area early Sunday morning.",
      },
      {
        title: "Mio Pond",
        text: "One of the toughest sections of the race. Canoes must navigate stumps and deadfalls as they enter the pond around 2 a.m., and its vast, dark waters can disorient even experienced paddlers.",
      },
      {
        title: "Mio Dam",
        text: "Teams must pass the dam within seven hours of the start or be disqualified. The rule ensures safety and keeps the race from spreading too far apart.",
      },
    ],
    quote: {
      text: "The marathon has strong ties to the Mio area. The Mio Dam is a major milestone. In many sports, you have to travel to see the best in the world\u2014but in marathon canoeing, the best are right here on the AuSable River.",
      by: "Crystal Filley, volunteer",
    },
    more: {
      text: "For more information, visit the marathon's website.",
      link: { label: "Marathon website", href: "https://www.ausablecanoemarathon.org" },
    },
  },
  {
    // Page 5 of the guide. It says "the weekend before Labor Day"; lib/calendar.ts explains
    // the dates.
    slug: "first-dam-canoe-challenge",
    when: "The weekend before Labor Day weekend",
    intro: "A family-friendly weekend on Mio Pond, with canoe races for all ages.",
    // The place, not the race. Photo: Notorious4life, CC0 (no credit needed)
    photo: {
      src: "/photos/guide/mio-pond.webp",
      alt: "Mio Pond under a blue sky, seen from above the trees",
      position: "50% 40%",
    },
    // The park's address, as the race gives it: https://miracing.com/events
    directions: "https://www.google.com/maps/dir/?api=1&destination=Oscoda+County+Park,+1110+Jay+Smith+Dr,+Mio,+MI+48647",
    details: [
      {
        title: "Races",
        text: "C-2 (two-person), men's and women's C-1 (solo), Old Timers, Juniors, and Fledglings.",
      },
      { title: "Aluminum canoe races", text: "Fun races with prizes, open to the public." },
      {
        title: "All skill levels",
        text: "The C-2 race attracts teams from major events like the AuSable River Canoe Marathon, and the day welcomes paddlers of all skill levels.",
      },
      {
        title: "Awards",
        text: "A traveling trophy is awarded, and top finishers may win back their sponsorship money.",
      },
      { title: "All weekend", text: "Camping, food, and fellowship." },
    ],
    more: {
      text: "For more information, contact:",
      // Exactly as the guide prints them, "cecilibugge" included
      contacts: [
        { name: "Cecilia Bugge", phone: "325-603-8061", email: "cecilibugge@gmail.com" },
        { name: "Danny Medina", phone: "989-329-8500", email: "9medina4@gmail.com" },
      ],
    },
  },
];
