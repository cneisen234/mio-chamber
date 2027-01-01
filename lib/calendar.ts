// Every event on the calendar, and the rules that work out its dates.
//
// Source: page 1 of the chamber's printed visitors guide, used as printed,
// unless a comment says otherwise. The chamber treats this as a yearly calendar,
// so each event has a pattern ("second Saturday of May") and carries on every
// year by itself. An event that happens only once has a plain date instead.
//
// To add an event, put it in the list below in the month it belongs to.

import { DAY, writeDay } from "@/lib/dates";

export type Span = { start: string; end: string };
type Rule = (year: number) => Span[];

const SUN = 0, MON = 1, TUE = 2, THU = 4, FRI = 5, SAT = 6;

const day = (year: number, month: number, date: number) => new Date(Date.UTC(year, month - 1, date));
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * DAY);
const iso = (d: Date) => d.toISOString().slice(0, 10);
const span = (first: Date, days = 1): Span => ({ start: iso(first), end: iso(addDays(first, days - 1)) });

/** The nth weekday of a month: nthDay(2027, 5, 2, SAT) is the second Saturday of May. */
function nthDay(year: number, month: number, n: number, weekday: number) {
  const first = day(year, month, 1);
  return addDays(first, ((weekday - first.getUTCDay() + 7) % 7) + (n - 1) * 7);
}
/** The last weekday of a month. */
function lastDay(year: number, month: number, weekday: number) {
  const end = day(year, month + 1, 0);
  return addDays(end, -((end.getUTCDay() - weekday + 7) % 7));
}

// The patterns. A weekend is Saturday and Sunday, counted by its Saturday.
const nth = (n: number, weekday: number, ...months: number[]): Rule => (y) =>
  months.map((m) => span(nthDay(y, m, n, weekday)));
const nthWeekend = (n: number, month: number): Rule => (y) => [span(nthDay(y, month, n, SAT), 2)];
const last = (weekday: number, month: number): Rule => (y) => [span(lastDay(y, month, weekday))];
const lastWeekend = (month: number): Rule => (y) => [span(lastDay(y, month, SAT), 2)];
/** The last weekend with both its days in the month. */
const lastFullWeekend = (month: number): Rule => (y) => [span(addDays(lastDay(y, month, SUN), -1), 2)];
/** The last seven days of the month. */
const lastWeek = (month: number): Rule => (y) => [span(day(y, month + 1, -6), 7)];
const every = (month: number, date: number): Rule => (y) => [span(day(y, month, date))];

const memorialDay = (y: number) => lastDay(y, 5, MON);
const laborDay = (y: number) => nthDay(y, 9, 1, MON);
const thanksgiving = (y: number) => nthDay(y, 11, 4, THU);

// ---- Events ----

export type CalendarEvent = {
  title: string;
  /** Its page is /events/<slug>. Only the four events with their own page have one. */
  slug?: string;
  place?: string;
  time?: string;
  note?: string;
  contact?: { name?: string; phone?: string; website?: string };
  /** Happens month after month, so it's on the calendar but not in the next 4. */
  monthly?: true;
} & (
  | { rule: Rule }
  | { date: string } // happens once
  | { month: number } // no day set: "Date to be announced" under that month
);

const calendarEvents: CalendarEvent[] = [
  // ---- January ----
  {
    // Already on the site before the guide
    title: "Puzzle Palooza",
    date: "2027-01-16",
    place: "305 E 9th St, Mio",
    time: "5:30 PM",
  },

  // ---- February ----
  {
    title: "Free Fishing Weekend",
    rule: nthWeekend(2, 2),
    place: "All lakes and waterways",
  },
  {
    title: "Luzerne Predator Round-Up",
    rule: lastWeek(2),
  },

  // ---- March ----
  {
    // Printed twice, also as "Oscoda County Gardeners Club". One club (Chris, 2026-12-21).
    title: "Mio Methodist Church Garden Club",
    rule: nth(2, MON, 3, 4, 5, 6, 7, 8, 9, 10),
    monthly: true,
    place: "Mio Methodist Church",
    time: "6:30 PM",
    contact: { name: "Linda", phone: "989-889-1032" },
  },
  {
    // Printed as the second Saturday of April. This is the 2027 date (Chris, 2026-12-21).
    title: "Chamber Trivia Night",
    date: "2027-03-13",
    place: "Mio Community Center",
    time: "6 PM",
  },
  {
    title: "Maple Syrup Weekend",
    rule: nth(3, SAT, 3),
  },

  // ---- April ----
  {
    title: "Soup and Pie Supper",
    rule: nth(1, SAT, 4),
    place: "Mio Methodist Church",
    time: "4:30 to 6 PM",
  },

  // ---- May ----
  {
    title: "Grow Show",
    rule: nth(2, SAT, 5),
    place: "Oscoda County Fairgrounds",
    time: "9 AM to 2 PM",
    contact: { phone: "989-826-8824" },
  },
  {
    title: "Elk Country Gobblers Banquet",
    rule: nth(3, SAT, 5),
    place: "Comins Township Hall",
  },
  {
    // The guide gives no day. Fourth Thursday comes from Comins Township's 2026
    // dates: https://cominstwp.com/events.html
    title: "Music at Boney Park",
    rule: nth(4, THU, 5, 6, 7, 8),
    monthly: true,
    place: "Boney Park, Fairview",
    time: "Potluck at 6 PM, live music at 7 PM",
  },
  {
    // Printed: "Friday and Saturday before Memorial Day weekend". Read as the Friday
    // and Saturday right before Memorial Day.
    title: "Community Yard Sale",
    rule: (y) => [span(addDays(memorialDay(y), -3), 2)],
    place: "Love Inc., 1558 N. Abbe Rd., Fairview",
  },
  {
    title: "Steiner's Museum Pancake Breakfast",
    rule: (y) => [span(addDays(memorialDay(y), -2))],
    time: "8 to 11 AM",
  },
  {
    // The guide says the date and location vary. Day, time and place from 2026:
    // https://www.upnorthvoice.com/news/2026/05/memorial-day-parades-and-ceremonies-across-the-region/
    title: "Memorial Day Ceremony",
    rule: (y) => [span(memorialDay(y))],
    place: "Oscoda County Veterans Memorial Park",
    time: "11 AM",
  },

  // ---- June ----
  {
    title: "Classic Car Show at Mio Moose",
    rule: nth(1, TUE, 6, 7, 8),
    monthly: true,
    place: "Mio Moose",
    time: "7 PM",
  },
  {
    title: "Mio Iris Show",
    rule: nth(1, SAT, 6),
    contact: { name: "Adam", phone: "989-574-7660" },
  },
  {
    // Second full weekend; Friday and Saturday, the days on its own guide page
    title: "Red, White & Blue Collar Festival",
    slug: "red-white-blue-collar-festival",
    rule: (y) => [span(addDays(nthDay(y, 6, 2, SAT), -1), 2)],
    place: "Downtown Mio",
  },
  {
    // Second weekend; three days, from its own guide page
    title: "Nor-East'r Music & Art Festival",
    slug: "noreastr-music-art-festival",
    rule: (y) => [span(addDays(nthDay(y, 6, 2, SAT), -1), 3)],
    place: "Oscoda County Fairgrounds",
  },
  {
    title: "AuSable Valley Triathlon",
    rule: nthWeekend(2, 6),
    note: "Sponsored by Love Inc.",
    contact: { phone: "989-848-2020" },
  },
  {
    title: "Free Fishing Weekend",
    rule: nthWeekend(2, 6),
  },
  {
    title: "St. Mary's 5K Walk/Run",
    rule: nth(2, SAT, 6),
    contact: { website: "www.olwshrine.org" },
  },
  {
    title: "Mio Methodist Church Garage Sale",
    rule: last(SAT, 6),
    place: "Mio Methodist Church",
    time: "9 AM to 4 PM",
  },
  {
    title: "Mio Moose Rummage & Bake Sale",
    rule: lastWeekend(6),
    place: "Mio Moose",
    time: "9 AM to 4 PM",
  },
  {
    title: "AuSable Valley Engine & Tractor Show",
    rule: lastWeekend(6),
    place: "Oscoda County Fairgrounds",
  },

  // ---- July ----
  {
    title: "Independence Day Celebration",
    rule: every(7, 3),
    place: "Skyline Event Center, Comins",
    time: "Music at 5 PM, fireworks at dusk",
  },
  {
    title: "Comins Parade & Picnic",
    rule: every(7, 4),
    place: "Comins",
    time: "11 AM",
    note: "Parade followed by a community picnic",
  },
  {
    title: "Mio July 4 Parade & Fireworks",
    rule: every(7, 4),
    place: "Mio",
    time: "Parade at 2 PM, fireworks at dusk over Mio Pond",
  },
  {
    title: "Fairview Chicken Dinner",
    rule: every(7, 4),
    place: "Downtown Fairview",
  },
  {
    title: "AuSable River Canoe Marathon",
    slug: "ausable-river-canoe-marathon",
    rule: lastFullWeekend(7),
    place: "Grayling to Oscoda",
    contact: { website: "ausablecanoemarathon.org" },
  },

  // ---- August ----
  {
    title: "Relief Sale",
    rule: nthWeekend(1, 8),
    place: "Oscoda County Fairgrounds",
  },
  {
    title: "Outdoor Assumption Mass",
    rule: nthWeekend(1, 8),
    place: "Our Lady of the Woods Shrine",
    contact: { phone: "989-826-5509" },
  },
  {
    title: "Heritage Days",
    rule: nthWeekend(2, 8),
    place: "Oscoda County Fairgrounds",
    contact: { phone: "734-788-3254" },
  },
  {
    title: "McKinley Fun Days",
    rule: nth(3, SAT, 8),
    time: "9 AM",
  },
  {
    // "First Dam Canoe Race" on the calendar page, "Challenge" on its own page. One says
    // the last weekend of August, the other the weekend before Labor Day. Counting back
    // from Labor Day keeps it off the holiday weekend in years when that starts in August.
    title: "First Dam Canoe Challenge",
    slug: "first-dam-canoe-challenge",
    rule: (y) => [span(addDays(laborDay(y), -9), 2)],
    place: "Mio Pond and Oscoda County Park",
  },

  // ---- September ----
  {
    // The guide gives no day. Saturday of Labor Day weekend comes from 2026:
    // https://www.upnorthvoice.com/arts-entertainment/2026/09/luzerne-plans-labor-day-weekend-end-of-summer-bash/
    title: "Labor Day Bash & Parade",
    rule: (y) => [span(addDays(laborDay(y), -2))],
    place: "Luzerne",
    note: "Parade, food, and fireworks at dusk",
  },
  {
    title: "Fairview Harvest Festival",
    rule: nth(2, SAT, 9),
    place: "Boney Park, Fairview",
    time: "1 PM",
  },

  // ---- October ----
  {
    title: "Quilt Show at Steiner Museum",
    rule: nthWeekend(1, 10),
    place: "Steiner Museum",
    contact: { name: "Cody", phone: "989-464-3217" },
  },
  {
    title: "Fall Pumpkin Festival",
    rule: nth(2, SAT, 10),
    place: "Comins",
    time: "Noon to 3 PM",
    note: "Pumpkin chunkin' and kids' games",
  },
  {
    // No day printed or found, so none is shown (Chris, 2026-12-21)
    title: "Lydia's Gate Halloween Party",
    month: 10,
    place: "Mio Moose",
    contact: { phone: "989-826-5588" },
  },
  {
    title: "Trick-or-Treat at Luzerne Park",
    rule: every(10, 31),
    place: "Luzerne Park",
    time: "4:30 to 6 PM",
  },
  {
    title: "Trick-or-Treat at Mio Moose",
    rule: every(10, 31),
    place: "Mio Moose",
    time: "5 to 7 PM",
  },

  // ---- November ----
  {
    title: "Chamber of Commerce Wine Tasting",
    rule: nth(1, SAT, 11),
    contact: { phone: "989-826-3331" },
  },
  {
    title: "Mio Christmas Parade",
    rule: (y) => [span(addDays(thanksgiving(y), 2))],
    place: "Mio",
    time: "6 PM",
    note: "Cookies and milk with Santa from 4 to 5:30 PM",
    contact: { phone: "989-826-3331" },
  },

  // ---- December ----
  {
    title: "Downtown Fairview Holiday Special",
    rule: nth(1, FRI, 12),
    place: "Boney Park, Fairview",
    time: "Tree lighting and carols from 5:30 to 6 PM",
    note: "Stores open 6 to 9 PM",
  },
  {
    title: "Kids' Lunch with Santa",
    rule: nth(2, SAT, 12),
    place: "Mio Moose",
    time: "2 PM",
    contact: { phone: "989-826-5800" },
  },
];

// ---- Reading the calendar ----

/** One event on its actual dates. `start` and `end` match when it's a single day. */
export type DatedEvent = Span & { event: CalendarEvent };

/** Everything with a date in a year, soonest first. */
function eventsInYear(year: number): DatedEvent[] {
  return calendarEvents
    .flatMap((event): DatedEvent[] => {
      if ("rule" in event) return event.rule(year).map((s) => ({ ...s, event }));
      if ("date" in event && event.date.startsWith(`${year}-`)) return [{ start: event.date, end: event.date, event }];
      return [];
    })
    .sort((a, b) => a.start.localeCompare(b.start));
}

/** Everything with a date in a month, including anything that runs into or out of it. */
export function getMonthEvents(year: number, month: number): DatedEvent[] {
  const { start, end } = span(day(year, month, 1), day(year, month + 1, 0).getUTCDate());
  return eventsInYear(year).filter((e) => e.start <= end && e.end >= start);
}

/** Events in a month whose day hasn't been announced. */
export function getUndatedEvents(month: number): CalendarEvent[] {
  return calendarEvents.filter((e) => "month" in e && e.month === month);
}

/** The days of a month in Sunday-to-Saturday weeks, with blanks before the 1st and after the last. */
export function monthWeeks(year: number, month: number): (string | null)[][] {
  const first = day(year, month, 1);
  const length = day(year, month + 1, 0).getUTCDate();
  const blanks = first.getUTCDay();
  return Array.from({ length: Math.ceil((blanks + length) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_, i) => {
      const n = week * 7 + i - blanks;
      return n >= 0 && n < length ? iso(addDays(first, n)) : null;
    }),
  );
}

/** "June 2027" */
export function monthName(year: number, month: number) {
  return writeDay(iso(day(year, month, 1)), { month: "long", year: "numeric" });
}

/** Everything still to come this year and next. An event stays until its last day has passed. */
function getUpcomingEvents(today: string): DatedEvent[] {
  const year = Number(today.slice(0, 4));
  return [...eventsInYear(year), ...eventsInYear(year + 1)].filter((e) => e.end >= today);
}

const FEW = 4;

// Monthly get-togethers are only on the calendar
const getNext = (today: string) => getUpcomingEvents(today).filter(({ event }) => !event.monthly);

/** The next few events, soonest first. */
export const getNextEvents = (today: string) => getNext(today).slice(0, FEW);

/** What's left of this month, for the top of Home. */
export const eventsThisMonth = (today: string) => getNext(today).filter((e) => e.start.slice(0, 7) <= today.slice(0, 7)).slice(0, FEW);

/** The next few after those, so Home never lists an event twice. */
export function eventsAfterThisMonth(today: string) {
  const listed = eventsThisMonth(today).length;
  return getNext(today).slice(listed, listed + FEW);
}

/** The next time an event with its own page is on. */
export const getNextDates = (slug: string, today: string) => getUpcomingEvents(today).find((e) => e.event.slug === slug);

/** Month + day for the flyer-style date lozenge: "JUN" "12", "JUN" "12–13", "JUN–JUL" "30–1". */
export function eventDateParts({ start, end }: Span) {
  const both = (options: Intl.DateTimeFormatOptions) =>
    [...new Set([writeDay(start, options), writeDay(end, options)])].join("–");
  return { month: both({ month: "short" }).toUpperCase(), day: both({ day: "numeric" }) };
}

/** The same dates in words, for screen readers: "June 12 to June 13". */
export function spokenDates({ start, end }: Span) {
  const words = (date: string) => writeDay(date, { month: "long", day: "numeric" });
  return start === end ? words(start) : `${words(start)} to ${words(end)}`;
}

/** Dates written out in full: "Friday, June 11 to Saturday, June 12, 2027". */
export function fullDates({ start, end }: Span) {
  const words = (date: string) => writeDay(date, { weekday: "long", month: "long", day: "numeric" }).replace(/ (\d)/, "\u00a0$1"); // keeps "June 12" together
  const year = end.slice(0, 4);
  return start === end ? `${words(start)}, ${year}` : `${words(start)} to ${words(end)}, ${year}`;
}
