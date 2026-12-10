@AGENTS.md

# Oscoda County Chamber of Commerce: design and decisions

**Live site:** oscodacountychamber.com. With Lets Talk Auction, this is one of the two sites Chris set as the quality bar. Chris's global rules apply; this file is only what's specific to this site.

## The look
- **Source:** the chamber's seal logo and their "We Need You" volunteer flyer.
- **Palette:** navy, river blue and brush green on warm paper. Exact values are at the top of `app/globals.css`.
- **Fonts:** Outfit (headings), Caveat (hand accent), Nunito Sans (body).
- **The pieces:** event pills that look like the chamber's real flyers (`EventCard`), and handwritten green accent lines.

## Decisions (Chris, 2026-11-18)
- **No email anywhere.** They're locked out of it.
- Chris manages the content, so never say Facebook is the most current source.
- Events live in `lib/chamber.ts`. Each pill keeps one short line: place, then a note.
- No bullet lists in cards, arrow links, floaty icons or invented sections.
- Nothing has a hover effect unless it's clickable.
