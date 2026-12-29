@AGENTS.md

# Oscoda County Chamber of Commerce: design and decisions

**Live site:** www.oscodacountychamber.com (the plain address forwards there). With Lets Talk Auction, this is one of the two sites Chris set as the quality bar. Chris's global rules apply; this file is only what's specific to this site.

## The look
- **Source:** the chamber's seal logo and their "We Need You" volunteer flyer.
- **Palette:** navy, river blue and brush green on warm paper. Exact values are at the top of `app/globals.css`.
- **Fonts:** Outfit (headings), Caveat (hand accent), Nunito Sans (body).
- **The pieces:** event pills that look like the chamber's real flyers (`EventCard`), and handwritten green accent lines.

## The shared parts
Pages only arrange these; a new page uses them too.
- **Everywhere:** `Button` (also `TextLink` and `ButtonRow`), `Title`, `Card`, `Icon`, `Photo`, `Glow`, `Page` (page top, section, navy end band), `form`.
- **Visitors Guide:** `Guide` has the page top, the map with its key, the numbered stops, the facts and the photo credit. `Listings` has the lists.
- **Dates:** a page can be days old when someone opens it, so anything that depends on today reads it in the browser with `use-today`.

## Decisions (Chris, 2026-11-18)
- **Every browser tab title** is the page's name, then "| Oscoda County Chamber of Commerce". The layout adds that ending, so a page only gives its name (2026-12-29).
- **Email:** info@oscodacountychamber.com, on the site since 2026-12-21. It replaced the old inbox they were locked out of, so the earlier "no email anywhere" rule is gone. The volunteer flyer's picture has an old address printed on it and stays as it is, because there's no replacement (Chris, 2026-12-22).
- Chris manages the content, so never say Facebook is the most current source.
- Events live in `lib/calendar.ts`, each with the pattern that works out its dates every year. Each pill keeps one short line: place, then the time.
- No bullet lists in cards, arrow links, floaty icons or invented sections.
- Nothing has a hover effect unless it's clickable.
- Never count the listings ("12 places to eat"). The guide's lists aren't everything there is (Chris, 2026-12-22). Trail mileages are fine.
- The Visitors Guide's river has to read as a river on phones too: wide and winding, never a thin strip down the side (Chris, 2026-12-22).
- **Every map opens showing the whole map, on phones too**, both on the page and in full screen. People zoom in from there; it never starts zoomed in (Chris, 2026-12-22). `MapViewer` does this for every map. As a map gets smaller its numbers and names get larger and there are fewer of them, and a name a number would cover gets its own spot (`phone` in the map's facts file). Look at each new map at 375, 768 and desktop width.
- **On phones a map's key is stacked**, one line or sign to a row with the words lined up (Chris, 2026-12-22). `.map-key` does this for every map.
- **Every map has the signs its printed map has** (Chris, 2026-12-22), from `components/MapIcons.tsx`, and each is a picture people recognize. The mapmaker's bridge mark was rejected: "this doesn't look like a bridge".
- **Every place on the guide's lists stays on the page, open or closed.** The list is the chamber's (Chris, 2026-12-22).
- **An email link shows the address itself**, never the word "Email", which does nothing for people with no mail program (Chris, 2026-12-22).
- On Shopping and Dining, each place's own website and email are listed even though the guide doesn't print them (Chris, 2026-12-22). Open a site and match it to the place before adding it. Never link one that's dead, for sale or someone else's. One that won't open for Claude stays off until Chris has opened it.
- **On Shopping and Dining, a place's own verified details replace the guide's when the two differ** (Chris, 2026-12-22). Those rows are marked `Printed:` in `lib/shopping.ts` and `lib/dining.ts`. On the other pages the guide's info stays as printed: list a difference for Chris and he decides.
- **The guide's list pages open with a photo**, so they match. Dining had a map there until Chris asked for a photo (2026-12-22).
- **The member list** (home page and Membership) holds only businesses and events in the visitors guide, plus the ones Chris named: Soady Poppers, Kindling Digital, DeerCamp, Lands of Nostalgia, Mio Flea Market and Mio Family Dentistry. Mio Moose Lodge and H&R Block stay off (Chris, 2026-12-22).
- **The share pictures** (what shows when someone shares a page): navy for the Visitors Guide, Events and each event page, light for the rest, because Chris liked both and wanted them both used (2026-12-22). They're `opengraph-image.png` in `app/`, `app/visitors-guide/` and `app/events/`. The last two are the same file, so change them together.
- The guide's toll-free number, (800) 800-6133, stays off the site (Chris, 2026-12-22).
- **Marketing files** go in `~/Desktop/mio-chamber-of-commerce-marketing/`: Facebook covers in `facebook-cover-photos`, QR codes in `qr-codes` (Chris, 2026-12-22).
