// Every date on the site, always by the clock in Mio. A day is plain "YYYY-MM-DD" text, so days sort correctly and no
// time zone can shift them.

const TIME_ZONE = "America/Detroit";

export const SECOND = 1000;
export const MINUTE = 60 * SECOND;
export const DAY = 24 * 60 * MINUTE;

const michiganDay = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" });

/** Today in Michigan, wherever the visitor or the server is. */
export const todayInMichigan = () => michiganDay.format(new Date());

/** A day in words: `writeDay("2027-06-12", { month: "long", day: "numeric" })` is "June 12". */
export const writeDay = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
