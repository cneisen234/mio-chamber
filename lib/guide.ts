// The Visitors Guide's main page. Names and facts come from the chamber's printed
// guide; the page number is noted beside each one. The addresses are permanent:
// they go on the printed QR codes.

export type GuideStop = { href: string; name: string; line: string };
export type GuidePhotoStop = GuideStop & { photo: string; alt: string; position?: string };

export const trailStops: GuideStop[] = [
  // Page 6
  { href: "/visitors-guide/luzerne-boardwalk", name: "Luzerne Boardwalk", line: "A half-mile walk through an old growth cedar swamp" },
  // Page 7
  { href: "/visitors-guide/ausable-river", name: "AuSable River", line: "Where to launch, camp, fish or take in the view" },
  // Page 8
  { href: "/visitors-guide/wolf-creek-trail", name: "Wolf Creek Trail System", line: "Walking, biking, cross-country skiing and snowshoeing" },
  // Page 9
  { href: "/visitors-guide/bull-gap-trail", name: "Bull Gap Trail", line: "100 miles of trail" },
  // Page 10
  { href: "/visitors-guide/orv-trail", name: "Oscoda County ORV Trail & Route", line: "25 miles of trail and 15 miles of route" },
];

export const townStops: GuideStop[] = [
  // Page 14
  { href: "/visitors-guide/dining", name: "Dining", line: "Where to eat while you're here" },
  // Page 12
  { href: "/visitors-guide/lodging", name: "Lodging & Campgrounds", line: "Hotels and motels, cabin rentals and campgrounds" },
  // Page 13
  { href: "/visitors-guide/shopping", name: "Shopping", line: "Bulk food, hardware, clothing, lumber and more" },
  // Page 11
  { href: "/visitors-guide/government-offices", name: "Government & Township Offices", line: "Phone numbers and addresses" },
];

export const waterStops: GuidePhotoStop[] = [
  // Page 15
  {
    href: "/visitors-guide/lakes",
    name: "Oscoda County Lakes",
    line: "Swimming, camping, fishing and boat launches",
    photo: "/photos/guide/mio-pond.webp",
    alt: "Mio Pond under a blue sky, seen from above the trees",
  },
  // Page 16
  {
    href: "/visitors-guide/super-hatches",
    name: "Super Hatches",
    line: "When the mayflies, caddis and stoneflies hatch",
    photo: "/photos/guide/ausable-fall.webp",
    alt: "The AuSable River in the fall, with red and orange leaves on the bank",
  },
  // Page 1
  {
    href: "/events",
    name: "Calendar of Events",
    line: "Festivals, parades and races, month by month",
    photo: "/photos/guide/canoe-marathon.webp",
    alt: "Three canoe teams racing at night in the AuSable River Canoe Marathon",
    position: "60% 100%",
  },
];
