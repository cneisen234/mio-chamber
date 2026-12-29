# Oscoda County Chamber of Commerce

The website of the Chamber of Commerce for Oscoda County, in Mio, Michigan: www.oscodacountychamber.com

- **The look and Chris's decisions:** `CLAUDE.md`
- **What's still open:** `plan.md`
- **The chamber's facts:** `lib/chamber.ts`
- **Events:** `lib/calendar.ts`, and `lib/eventPages.ts` for the ones with their own page
- **The Visitors Guide:** `lib/guide.ts` for its main page, and one file in `lib/` for each page under it
- **The maps:** drawn from `data/maps/drawn/`, with their names and stops in that page's file in `lib/`
- **Keys for the contact form:** `.env.example`

There's no database, and the site isn't connected to Pilot Light.

```bash
npm run dev
```
