# Oscoda County Chamber: Visitors Guide, Calendar & Contact Plan

> **Purpose of this file:** the single source of truth for this round of updates, so work can resume in a fresh chat with nothing lost. **Update the Progress Tracker (Section 7) after every step.**
>
> **Temporary working doc.** Delete it when every step is done.
>
> **Source:** Chris's decisions, Megan's 16-item list, the printed visitors guide pages and the chamber meeting (all 2026-12-21). Do not add, remove or reinterpret anything. If something is unclear, ask Chris.

---

## 0. Context for resuming (read this first in a new chat)

**What we're building:** the chamber's paper visitors guide moves onto the website, along with a real calendar, their new email address and a contact form.

- **Site:** this repo, live at https://www.oscodacountychamber.com. Next.js 16, Tailwind v4, no database.
- **Guide page photos:** `~/Desktop/mio-chamber-visitors-guide/`, named `page-01-…` to `page-16-…`. They are vital. Never delete or change them.
- **Existing look:** navy, river blue and brush green on warm paper. Outfit, Caveat and Nunito Sans. Tokens are at the top of `app/globals.css`.

### Ground rules
1. **NOTHING from the printed pages affects the design. NOTHING.** They are only for content and information. Not their fonts, colors, layout, artwork or photos. The design comes from the site's existing look, Chris's rules and what we decided together.
2. **Use the chamber's info exactly as they gave it.** Whether it's correct is their responsibility. Chris made exceptions for Rainbow Resort (10i), five shops (10j) and McKinley Tavern (9c), which use their own verified details.
3. **Trim only the fat.** Make the info easier to get to, and never cut anything that adds value.
4. **One step at a time.** Chris reviews at every checkpoint before the next phase starts.
5. **Chris does all commits.** Claude never commits, pushes or touches Vercel.
6. **No ads of any kind**, including the ads printed on the guide pages.
7. **Site rules still apply** (`CLAUDE.md`): no arrow links, no bullet lists in cards, no floating animations, and no hover effect on anything that isn't clickable.
8. **WCAG 2.1 AA on everything new**, built in from the start.

### Locked decisions

| Area | Decision |
|---|---|
| Guide home | **Explore becomes the Visitors Guide**, in the same menu spot, so there are still five links. Old `/explore` links forward to it |
| Main visual | **The blue river from the chamber's seal**, drawn large, winds down the guide's main page with the items along it |
| Events | All rolled into the calendar. **The four with info open their own pages. The rest have no link.** It must be obvious which is which |
| Next 4 | The current events list shows the next 4, soonest first. When one passes, the next moves up. Monthly repeats are left out |
| Calendar | A real month calendar. People pick a month and see its events. Treated as the same every year |
| Contact options | I want to be a member · I want to volunteer · I'm planning a visit · Something else. **Each has its own confirmation** |
| Email | info@oscodacountychamber.com (replaces the old "no email anywhere" rule) |
| QR codes | One for each of the 15 items, so each has its own address. We supply only the codes, not a pamphlet |
| Maps | **All five drawn from scratch in the site's own style, so they match** (Chris, 2026-12-22). The information comes from the printed pages and official trail data |
| Photos | Claude finds them. The guide's own photos aren't needed |
| Trivia night | Saturday, March 13, 2027, 6 PM, Mio Community Center. The printed April listing is left off |
| Garden clubs | The two listings are treated as one: Mio Methodist Church Garden Club |
| Lydia's Gate Halloween Party | "Date to be announced" under October |

### Not in this round
The member list (waiting on the chamber), the quilt map and the museum (waiting on Chris), ads, the trip planner widget and the printed pamphlet.

---

## 1. ⚠️ Manual actions CHRIS must do

Each one is repeated at the step it blocks. Keys go straight into `.env.local` and Vercel, never in chat.

- **M1** SendGrid, so the form can send email (Step 3)
- **M2** Google reCAPTCHA v3 keys (Step 3)
- **M3** Settings in Vercel, then publish (Step 12)
- **M4** Scan the QR codes with a phone (Step 13)

---

## 2. Web addresses

**These are permanent once the QR codes are printed.** All start with `https://www.oscodacountychamber.com`.

| # | Item | Address | Kind |
|---|---|---|---|
| - | Visitors Guide main page | `/visitors-guide` | Main page |
| 1 | Calendar of Events | `/events` | Calendar |
| 2 | Red, White & Blue Collar Festival | `/events/red-white-blue-collar-festival` | Event |
| 3 | Nor-East'r Music & Art Festival | `/events/noreastr-music-art-festival` | Event |
| 4 | AuSable River Canoe Marathon | `/events/ausable-river-canoe-marathon` | Event |
| 5 | First Dam Canoe Challenge | `/events/first-dam-canoe-challenge` | Event |
| 6 | Luzerne Boardwalk | `/visitors-guide/luzerne-boardwalk` | Map |
| 7 | AuSable River | `/visitors-guide/ausable-river` | Map |
| 8 | Wolf Creek Trail System | `/visitors-guide/wolf-creek-trail` | Map |
| 9 | Bull Gap Trail | `/visitors-guide/bull-gap-trail` | Map |
| 10 | Oscoda County ORV Trail & Route | `/visitors-guide/orv-trail` | Map |
| 11 | Government & Township Offices | `/visitors-guide/government-offices` | List |
| 12 | Lodging & Campgrounds | `/visitors-guide/lodging` | List |
| 13 | Shopping | `/visitors-guide/shopping` | List |
| 14 | Dining | `/visitors-guide/dining` | List |
| 15 | Oscoda County Lakes | `/visitors-guide/lakes` | Lakes |
| 16 | Super Hatches | `/visitors-guide/super-hatches` | Chart |

Items 2 to 16 get a QR code. The calendar wasn't marked for one.

---

## 3. Design

### 3A. Visitors Guide main page
- The river is **traced from the seal** (`public/photos/logo.webp`), not drawn by hand, in the seal's own blue. It stays still: no animation. No text sits on top of it.
- Items sit along its banks in three groups: **Trails and maps** (6 to 10), **Eat, stay, shop and local offices** (11 to 14), and **Lakes and fishing** (15 and 16). One stop leads to the calendar, where the four events live. On the page the headings are "Trails and maps", "Eat, stay and shop" and "Lakes, fishing and events", with the calendar under the last one.
- On phones, the river is wide and winds from one side to the other, open beside each photo, then widens into the pool. **Never a thin strip down the side** (Chris, 2026-12-22).
- **Never count the listings** ("12 places to eat"). The guide's lists aren't everything there is (Chris, 2026-12-22). Trail mileages are fine.
- It replaces the four cards with plain colored circles. The warbler and seasons sections stay below.

### 3B. The four kinds of item page
Every page has a link back to the guide, its own title and description, and a "Get directions" button where there's a place to go.

- **Event:** large photo; when, where and who to contact; then the trimmed story.
- **Map:** the quick facts and directions; the map, which always shows whole, on phones too, and opens full screen (whole again) to zoom; a link to the official map.
- **List:** clean rows with tap to call, directions, and a website or email where one was given. Lodging is grouped as hotels and motels, cabin rentals and campgrounds.
- **Lakes and hatches:** lakes can be narrowed by swimming, camping, fishing or boating, with a small dropdown on phones. Hatches are a readable chart, grouped as mayflies, caddis and stoneflies.

### 3C. Calendar
- **Computer:** a full month grid with event names in the days.
- **Phone:** the days with events are marked, and that month's events are listed underneath.
- **Clickable events** are solid navy with a green "See details" button in the list. **The rest** are plain text with no button and no hover effect. Color is never the only difference.
- **The month's list** is agenda style: rows with a thin line between them and every date the same size. The next 4 stay as pills, all the same height.
- Events with no set day are listed under their month as "Date to be announced".

---

## 4. Calendar events and dates

The calendar works each date out from its pattern, so it carries on every year. The 2027 dates below are what to test against.

**How patterns are read:** a weekend is Saturday and Sunday, counted by its Saturday. A "full weekend" has both days in the month. An event stays listed until its last day has passed, in Michigan time.

| Event | Pattern | 2027 |
|---|---|---|
| Puzzle Palooza | One date, already on the site | Jan 16 |
| Free Fishing Weekend | Second weekend of February | Feb 13–14 |
| Luzerne Predator Round-Up | Last week of February | Feb 22–28 |
| Mio Methodist Church Garden Club *(repeats)* | Second Monday, March–October, 6:30 PM | Mar 8, Apr 12, May 10, Jun 14, Jul 12, Aug 9, Sep 13, Oct 11 |
| **Chamber Trivia Night** | One date, 6 PM | Mar 13 |
| Maple Syrup Weekend | Third Saturday of March | Mar 20 |
| Soup and Pie Supper | First Saturday of April | Apr 3 |
| Grow Show | Second Saturday of May | May 8 |
| Elk Country Gobblers Banquet | Third Saturday of May | May 15 |
| Music at Boney Park *(repeats)* | Fourth Thursday, May–August | May 27, Jun 24, Jul 22, Aug 26 |
| Community Yard Sale | Friday and Saturday before Memorial Day | May 28–29 (see Section 6) |
| Steiner's Museum Pancake Breakfast | Saturday of Memorial Day weekend | May 29 |
| Memorial Day Ceremony | Memorial Day, 11 AM, Oscoda County Veterans Memorial Park | May 31 |
| Classic Car Show at Mio Moose *(repeats)* | First Tuesday, June–August | Jun 1, Jul 6, Aug 3 |
| Mio Iris Show | First Saturday of June | Jun 5 |
| **Red, White & Blue Collar Festival** (opens a page) | Second full weekend of June | Jun 11–12 (see Section 6) |
| **Nor-East'r Music & Art Festival** (opens a page) | Second weekend of June, three days | Jun 11–13 |
| AuSable Valley Triathlon | Second weekend of June | Jun 12–13 |
| Free Fishing Weekend | Second weekend of June | Jun 12–13 |
| St. Mary's 5K Walk/Run | Second Saturday of June | Jun 12 |
| Mio Methodist Church Garage Sale | Last Saturday of June | Jun 26 |
| Mio Moose Rummage & Bake Sale | Last weekend of June | Jun 26–27 |
| AuSable Valley Engine & Tractor Show | Last weekend of June | Jun 26–27 |
| Independence Day Celebration (Comins) | July 3 | Jul 3 |
| Comins Parade & Picnic | July 4 | Jul 4 |
| Fairview Chicken Dinner | July 4 | Jul 4 |
| Mio July 4 Parade & Fireworks | July 4 | Jul 4 |
| **AuSable River Canoe Marathon** (opens a page) | Last full weekend of July | Jul 24–25, not Jul 31 |
| Relief Sale | First weekend of August | Aug 7–8 |
| Outdoor Assumption Mass | First weekend of August | Aug 7–8 |
| Heritage Days | Second weekend of August | Aug 14–15 |
| McKinley Fun Days | Third Saturday of August | Aug 21 |
| **First Dam Canoe Challenge** (opens a page) | Weekend before Labor Day weekend | Aug 28–29 |
| Labor Day Bash & Parade | Saturday of Labor Day weekend | Sep 4 |
| Fairview Harvest Festival | Second Saturday of September | Sep 11 |
| Quilt Show at Steiner Museum | First weekend of October | Oct 2–3 |
| Fall Pumpkin Festival | Second Saturday of October | Oct 9 |
| Lydia's Gate Halloween Party | None found | Date to be announced |
| Trick-or-Treat at Mio Moose | October 31 | Oct 31 |
| Trick-or-Treat at Luzerne Park | October 31 | Oct 31 |
| Chamber of Commerce Wine Tasting | First Saturday of November | Nov 6 |
| Mio Christmas Parade | Saturday after Thanksgiving | Nov 27 |
| Downtown Fairview Holiday Special | First Friday of December | Dec 3 |
| Kids' Lunch with Santa | Second Saturday of December | Dec 11 |

**Next 4 as of today (2026-12-21):** Puzzle Palooza, Free Fishing Weekend, Luzerne Predator Round-Up, Trivia Night.

Three patterns came from research, not the printed page: Memorial Day ([Up North Voice](https://www.upnorthvoice.com/news/2026/05/memorial-day-parades-and-ceremonies-across-the-region/)), the Labor Day Bash ([Up North Voice](https://www.upnorthvoice.com/arts-entertainment/2026/09/luzerne-plans-labor-day-weekend-end-of-summer-bash/)) and Boney Park ([Comins Township](https://cominstwp.com/events.html)). All are based on 2026 only.

---

## 5. Build steps (14 steps, 5 phases)

### Phase 1: Contact

**Step 1: Email across the site.** Add info@ to `lib/chamber.ts`, then show it on the Contact page (its own card), in the footer, and on Membership, Volunteer and About wherever they say to call or message. Update the "no email" rule in `CLAUDE.md`. Also fix a small bug found while planning: the site gives its own address without "www", but the live site forwards to "www". Point `siteUrl` at the www address.

**Done when:** the email shows everywhere people are told to get in touch, and tapping it starts an email.

**Step 2: Contact form.** On the Contact page.
- Fields: reason, name, email, phone (optional), message. No separate business name field (Chris, 2026-12-21). Errors show beside their field.
- Join and Volunteer buttons open the form with the right reason already picked.
- Every message goes to info@, with the reason in the subject. Replying goes straight to the visitor.
- If sending fails, the visitor is told and shown the phone number and email. It never pretends to have sent.

Confirmations (drafts for Chris to approve at Checkpoint 1):

| Reason | Confirmation |
|---|---|
| I want to be a member | Thanks for your interest in joining the Chamber! We'll reach out soon with the next steps. |
| I want to volunteer | Thanks for offering to help! We'll be in touch soon. |
| I'm planning a visit | Thanks for reaching out! We'll get back to you soon to help with your trip. |
| Something else | Thanks for your message! We'll get back to you soon. |

**Done when:** each reason shows its own confirmation, and empty or wrong fields are caught.

**Step 3: The email, sending and spam protection.** The same setup as Kindling's own site and Fitness Inspired.
- **The email the chamber receives:** designed in the site's own look, with a plain-text version. It shows the reason, name, email, phone and message, and the reason is in the subject.
- **SendGrid** sends it (M1).
- **reCAPTCHA v3** runs invisibly on every page (M2), with Google's badge hidden and its notice in the footer. The hidden field that catches bots went in with Step 2.
- **Env files:** `.env.local` holds the real keys and never leaves this computer (created 2026-12-21 with the key names, for Chris to fill in). `.env.example` lists the names only. The site already ignores every `.env` file, so `.env.example` needs an exception in `.gitignore`.
- Restart the site after the keys go in, or it won't see them.

> **⚠️ MANUAL GATE (M1): SendGrid.**
> 1. SendGrid → **Settings → Sender Authentication → Authenticate Your Domain** → `oscodacountychamber.com`.
> 2. Add the DNS records it shows in **Squarespace** (that's where this domain's DNS is), then press **Verify**. Only add its CNAME records. Leave the existing MX, SPF and DMARC records alone, and skip the DMARC record SendGrid suggests, because the domain already has one. That one tells inboxes to reject mail that isn't verified, so nothing arrives until this is done.
> 3. SendGrid → **Settings → API Keys** → create a key that can only send mail.
> 4. Fill these in, in `.env.local`: `SENDGRID_API_KEY`, `CONTACT_TO_EMAIL` (Chris's own address on this computer; info@oscodacountychamber.com goes only in Vercel) and `CONTACT_FROM_EMAIL` (website@oscodacountychamber.com; it doesn't need its own inbox).
>
> ☑ once a test message lands in Chris's inbox. **No test emails ever go to the chamber's inbox** (Chris, 2026-12-21).

> **⚠️ MANUAL GATE (M2): reCAPTCHA.**
> 1. <https://www.google.com/recaptcha/admin/create> → type **v3** → domains `oscodacountychamber.com` and `localhost`.
> 2. Fill these in, in `.env.local`: `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY`.
>
> ☑ once the form sends with the check on.

**Checkpoint 1:** one test for each reason goes to Chris's inbox; Chris approves the emails and the confirmations.

### Phase 2: Calendar

**Step 4: The events and their dates.** `lib/calendar.ts` holds every event in Section 4 with its pattern and details, as printed. One-time events (Puzzle Palooza, Trivia Night) move here too, so there is one list. Update `CLAUDE.md`, which says events live in `lib/chamber.ts`.

**Done when:** the worked-out dates match every 2027 date in Section 4.

**Step 5: Next 4.** The Events page and the home page's "Coming up" show the next 4 in the existing event pills. Multi-day events show their full dates. Remove the past Light Parade from the Events page's description.

**Done when:** it shows the four events listed in Section 4, and moving the date forward brings the next one up.

**Step 6: Month calendar.** Below the next 4, as described in 3C. Previous and next buttons plus a month picker. It opens on the current month.

**Done when:** June 2027, the busiest month, is easy to read on a phone and a computer, and it works by keyboard and screen reader.

**Checkpoint 2:** Chris picks through the months, can tell right away which events are clickable, and approves the calendar. The four "See details" links open once Steps 9 and 10 build their pages, so nothing is published until then.

### Phase 3: Visitors Guide

**Step 7: Find the maps and photos.**
- **Maps:** the current official versions from the U.S. Forest Service (6, 7, 8) and the Michigan DNR (9, 10), including the DNR's GPS files. Check that each may be reused. If no clean copy of the Luzerne Boardwalk map exists, draw one in the site's style from the printed labels. If any other can't be found or reused, link to the official source and tell Chris.
- **Photos:** real photos of the actual places and events, free to use, with the source and license of each recorded and credit given where required. Never pass off another place as Oscoda County. If a real one can't be found, that page is designed to look finished without it, and Chris is told.

**Done when:** every map and photo is in a list with its source and license.

**Step 8: Main page.** Build `/visitors-guide` as described in 3A. Forward `/explore`. Update the menu, footer, home page buttons and sitemap.

**Done when:** it sits side by side with the reference sites and holds up, on a phone and a computer.

**Step 9: One page of each kind.** Red, White & Blue Collar Festival (event), AuSable River (map, with its 18 stops and what each has written out as a list), Dining (list), Lakes and Super Hatches.

**Checkpoint 3:** Chris reviews the main page and these five before the rest are built.

**Step 10: The remaining pages.** Each is its own task in the tracker:
Nor-East'r · Canoe Marathon · First Dam · Luzerne Boardwalk · Wolf Creek · Bull Gap · ORV Trail & Route · Government & Township Offices · Lodging & Campgrounds · Shopping.

**Checkpoint 4:** Chris reviews them. Every page is compared with its printed page, so nothing of value was lost and every name, number and address matches.

### Phase 4: Finish and publish

**Step 11: Full check.** Every new and changed page, at phone and computer width: keyboard, screen reader labels, contrast, 320px width, reduced motion, the accessibility scan, type-check, lint, build, and `site-check.py` passing.

**Step 12: Publish.**

> **⚠️ MANUAL GATE (M3): Vercel and publish.**
> 1. Vercel → the chamber project → **Settings → Environment Variables** → add the five values from M1 and M2.
> 2. Commit and push.
> 3. Test from the live site with `CONTACT_TO_EMAIL` set to Chris's address in Vercel. Once it arrives, change it to info@oscodacountychamber.com and redeploy.
>
> ☑ once the message arrives and Claude has opened all 17 addresses in Section 2 on the live site.

### Phase 5: QR codes

**Step 13: The 15 codes.** Print-ready files (SVG and large PNG) in `~/Desktop/mio-chamber-of-commerce-marketing/qr-codes/` (Chris made the call on the folder, 2026-12-22), each named for its item. Each points straight at our own address, never through a QR service that could expire or charge. Claude reads every code back to confirm its address.

> **⚠️ MANUAL GATE (M4): Scan them.** Scan all 15 with a phone, from paper if possible, before the chamber prints any.
>
> ☑ once all 15 open the right page.

**Step 14: Wrap up.** `CLAUDE.md` has the new decisions, then this file is deleted.

---

## 6. For Chris to confirm (nothing here blocks starting)

1. **Community Yard Sale:** the page says "Friday and Saturday before Memorial Day weekend". The plan uses the Friday and Saturday right before Memorial Day (May 28–29). Read literally, it could mean a week earlier. Needed by Step 4.
2. **Red, White & Blue Collar Festival days:** the page says "second full weekend", but also that vendors are open "both Friday and Saturday". The plan uses Friday and Saturday. Needed by Step 4.

---

## 6B. Maps and photos (Step 7, found 2026-12-22)

Approved by Chris 2026-12-22. The photos are in `public/photos/guide/` and the finished map drawings are in `data/maps/drawn/`. What they were drawn from (trail data, Census files and scripts) is in `~/Desktop/mio-chamber-visitors-guide/map-sources/`, because the site doesn't use any of it.

### Maps

**The DNR's own map files can't go on our site.** Its [website policy](https://www.michigan.gov/dnr/about/dnr-website-and-application-policies) bars using its content on another site without written permission. Its trail data is different: a public record with "no restrictions on the use, reproduction, or distribution". So those maps get drawn in the site's own style from the data, with a link to the official map.

| Page | What we use | Source and terms |
|---|---|---|
| 6 Luzerne Boardwalk | Draw it from trail data plus the printed labels. No clean copy exists online | [DNR open trail data](https://gisagodnr.state.mi.us/arcgis/rest/services/DNR/DNRTrailsOPENDATA/FeatureServer), layer 4, Shore To Shore Trail. No restrictions |
| 7 AuSable River | Draw it like the others. The official copy matches the printed map and is sharp enough to read every label. **Two rows of its table differ, so use the printed ones:** 11 McKinley Landing is restrooms, canoe access and fishing; 18 4001 Bridge Landing is restrooms, canoe access, picnic area, fishing and fee | [Forest Service PDF on Recreation.gov](https://cdn.recreation.gov/public/2024/01/29/18/02/10214374_bf92f4cf-804b-41c4-bf00-abda0b2be434.pdf). U.S. government work, credit the Forest Service |
| 8 Wolf Creek | Draw it from trail data. No clean copy exists online. Location posts come from the printed map | [Forest Service trail data](https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_TrailNFSPublish_01/MapServer), trails H55 to H55-4. [May be copied](https://www.fs.usda.gov/about-agency/disclaimers-important-notices), credit requested |
| 9 Bull Gap | Draw it from trail data, link to the [official map](https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/_Archived/ORV/Maps-Trail/mack_lake_motorized_trail.pdf) and [GPS file](https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/ORV/Maps-Trail/ORVMackLakeMotorizedTrailMAT.gpx) | DNR open trail data, layer 12, "ORV Mack Lake Motorized Trail MAT". No restrictions |
| 10 ORV Trail & Route | Draw it from trail data, link to the [official map](https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/_Archived/ORV/Maps-Trail/mio_trail_and_route.pdf) and GPS files ([trail](https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/ORV/Maps-Trail/ORVMioTrailMIT.gpx), [route](https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/ORV/Maps-Trail/ORVMioRouteMIR.gpx), [Hunt Creek](https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/ORV/Maps-Trail/HuntCreekMotorcycleTrailHCM.gpx), [Mio to Meadows](https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/ORV/Maps-Trail/MioToMeadowsMCCCTMotorcycleTrailMMM.gpx)) | DNR open trail data, layers 11 to 13, Mio Trail MIT, Mio Route MIR and Hunt Creek. No restrictions |

The GPS files are linked on the DNR's site, never copied to ours.

**All five printed maps are readable** (checked up close 2026-12-22), and the trail data matches the printed trails. Nothing more is needed from Chris for the maps themselves. The roads, river and lakes underneath come from the Census Bureau's public map data (TIGER/Line 2026, no restrictions), for Oscoda, Alcona, Ogemaw and Montmorency counties. The originals are in `map-sources/census/` (above). Step 11 moved them out of the project instead of deleting them, in case another map needs them.

**Page 8's article:** the printed page itself starts mid-sentence (Chris sent a close-up 2026-12-22, nothing is cut off). Start it at "Ideal for walking, biking, cross-country skiing, and snowshoeing…" and keep the Huron-Manistee National Forests as the trail's location.

### Photos

| Page | Photo | By | License |
|---|---|---|---|
| Main page | [Highbanks Overlook at sunset](https://commons.wikimedia.org/wiki/File:HMNF_AuSableRiver_HighbanksOverlook_(17762226084).jpg) | U.S. Forest Service | Public domain, credit requested |
| 2 Red, White & Blue Collar | [Downtown Mio](https://commons.wikimedia.org/wiki/File:Downtown_Mio,_MI.jpg) (the place, not the festival) | Notorious4life | CC0, no credit needed |
| 4 Canoe Marathon | [The race at night, 2010](https://commons.wikimedia.org/wiki/File:Au_Sable_River_Canoe_Marathon_by_Mark_Bialek.jpg) | Mark Bialek | Free with credit: "Mark Bialek", linked to markbialek.com |
| 5 First Dam, 15 Lakes | [Mio Pond](https://commons.wikimedia.org/wiki/File:Mio_Dam_reservoir_(Oscoda),_MI.jpg) (the place, not the race) | Notorious4life | CC0, no credit needed |
| 6 Luzerne Boardwalk | [On the Luzerne Boardwalk](https://www.flickr.com/photos/52998628@N00/3717032990), July 2009, 768 x 1024 | orangeandbrown | CC BY-NC-SA 2.0: non-commercial use only, credit, link to the license, say it's cropped |
| 7 AuSable River | [Canoe below an overlook](https://commons.wikimedia.org/wiki/File:HMNF_AuSableRiver_(18197152840).jpg) and [fall color](https://commons.wikimedia.org/wiki/File:HMNF_AuSableRiver_FC0927214_(15243932217).jpg) | U.S. Forest Service | Public domain, credit requested |
| 8 Wolf Creek | [The AuSable River in the Mio Ranger District](https://www.flickr.com/photos/usfs_eastern_region/53367421840/) (the river, not the trail; the credit on the page says so) | Maille O'Toole, U.S. Forest Service | Public domain, credit requested |
| 9 Bull Gap | [Mack Lake Campground, on the trail system](https://www.flickr.com/photos/usfs-hmnf/24717714222/), May 2011 (Chris didn't want a winter photo) | U.S. Forest Service | Public domain, credit requested |
| 10 ORV Trail & Route | [Cedar Creek Motorsport Trail](https://www.flickr.com/photos/usfs-hmnf/23608486463/), August 2014. It's another trail in the same national forests, over on the Manistee side, and the page's credit names it. No free photo of the Mio Trail or Route was found | U.S. Forest Service | Public domain, credit requested |
| 11 Government offices | [Oscoda County Courthouse](https://commons.wikimedia.org/wiki/File:Oscoda_County_Courthouse_(Michigan).jpg) | Notorious4life | CC0, no credit needed |
| 12 Lodging | [River Dune Campground](https://commons.wikimedia.org/wiki/File:HMNF_AuSableRiver_RiverDuneCG_(17762194644).jpg) | U.S. Forest Service | Public domain, credit requested |
| 13 Shopping | [Fairview](https://commons.wikimedia.org/wiki/File:Fairview_(Oscoda),_Michigan.jpg) | Notorious4life | CC0, no credit needed |
| 14 Dining | The grazing table already on the home and About pages, `public/photos/grazing-table.webp` | The chamber | The chamber's own, no credit needed |

**No free photo found:** Nor-East'r. None of the festival, the First Dam race itself or a local restaurant either. These need photos from the chamber or the organizers, or the page is designed to look finished without one. Super Hatches is a chart and doesn't need one.

### Found along the way (Chris approved both, 2026-12-22)
- **Bull Gap Trail was renamed.** The DNR now calls it "Mack Lake Motorized Trail (formerly Bull Gap Trail)", so signs and GPS files may use the new name. Keep the chamber's name and mention the new one.
- **Every map shows the signs its printed map shows** (Chris, 2026-12-22): parking, trailheads, ranger station, bridges, fishing and so on. They are all in `components/MapIcons.tsx`; reuse them on any new map. A bridge is a picture of a bridge, not the mapmaker's mark.
- **Wolf Creek flood damage stays off the page** (Chris, 2026-12-22). The page gives the Mio Ranger Station's address, phone and website for questions instead.

---

## 7. Progress Tracker

**Status key:** ☐ not started · ◐ in progress · ☑ done · ⊘ skipped

**Current phase:** Phase 4. Chris called Checkpoint 4 done on 2026-12-22. Step 11, the full check, is done. Step 12 is skipped, because Chris publishes the site himself. Step 13, the QR codes, was done on 2026-12-30.

| Step | Description | Status | Notes |
|---|---|---|---|
| 1 | Email across the site | ☑ | 2026-12-21. Also fixed the www address and the contrast on the footer's Kindling Digital link |
| 2 | Contact form and confirmations | ☑ | 2026-12-21 |
| 3 | The email, sending and spam protection | ☑ | 2026-12-21. All four test emails reached Chris, and Chris is happy with them |
| - | ⚠️ M1 SendGrid | ☑ | 2026-12-21. The key still has full access; switch it to Mail Send only before Step 12 |
| - | ⚠️ M2 reCAPTCHA | ☑ | 2026-12-21. Checked 2026-12-22: it runs on every page, Page not found included. New pages get it automatically. Check it again on the live site in Step 12 |
| - | Checkpoint 1 | ☑ | 2026-12-21. Emails and confirmation wording approved |
| 4 | Events and their dates | ☑ | 2026-12-21. All 44 match Section 4. Trivia Night now shows on the home and Events pages |
| 5 | Next 4 | ☑ | 2026-12-21. Clickable events are navy with a green See details button; first one shows up in the list in the spring |
| 6 | Calendar of Events (page 1) | ☑ | 2026-12-21. Runs a year ahead from the current month. Keyboard tested, and what a screen reader gets from it was checked in Step 11 |
| - | Checkpoint 2 | ☑ | 2026-12-22. Chris approved the calendar |
| 7 | Find the maps and photos | ☑ | 2026-12-22. Listed in Section 6B. All five maps get drawn from scratch |
| 8 | Visitors Guide main page | ☑ | 2026-12-22. The item links open "Page not found" until Steps 9 and 10 build those pages, so don't publish before then |
| 9a | Red, White & Blue Collar Festival (page 2) | ☑ | 2026-12-22. Chris approved it. The other three event pages use the same layout; their details go in `lib/eventPages.ts`. Photo is downtown Mio until there's one of the festival |
| 9b | AuSable River (page 7) | ☑ | 2026-12-22. Chris approved it. The other four map pages reuse `MapDrawing` and `MapViewer`; the scripts that make a drawing are in `map-sources/census/drawing/` (Section 6B). Main roads follow the printed map, so check that on the other four too (Chris caught Old State Rd). To confirm: where stop 5, the Scenic Overlook, really is (the printed map and Google are over half a mile apart) |
| 9c | Dining (page 14) | ☑ | 2026-12-22. Chris approved it, then asked for the same treatment as Shopping, and for a photo in place of its map so the pages match. The photo is the chamber's own (Section 6B). Grouped by town, with links at the top to jump to each. 4 websites and 4 emails added; `lib/dining.ts` says where each came from and what was left off. All 12 directions checked in Google Maps. **One corrected from the guide:** DJ's Scenic Bar & Restaurant is now McKinley Tavern, same address, (989) 848-5431, from Google's listing and the tavern's own Facebook page. **To tell the chamber:** that one. **Waiting on Chris:** whether ma-deeters.com opens for him, so it can go on |
| 9d | Oscoda County Lakes (page 15) | ☑ | 2026-12-22. Chris approved it and is fine with the open questions. Joseph Pillars Park's location comes from the Big Creek Township page he found. Milkie Way Dr. stays as the guide prints it |
| 9e | Super Hatches (page 16) | ☑ | 2026-12-22. Chris approved it and loves the bars. Latin names are as printed; three look misspelled (Pycropsyche, biliniata, Ephemera lata) |
| - | Checkpoint 3 | ☑ | 2026-12-22. Chris approved the main page and the five pages |
| 10a | Nor-East'r Music & Art Festival (page 3) | ☑ | 2026-12-22. Chris moved on to the next page. No photo we can use yet, so the date banner stands in for it; add one in `lib/eventPages.ts` when the organizers send it. Address and 2027 dates checked on noreastrfest.org |
| 10b | AuSable River Canoe Marathon (page 4) | ☑ | 2026-12-22. Chris moved on to the next page. Photo credit to Mark Bialek is at the bottom of the page and has to stay. Directions go to Mio Dam, since the race starts in Grayling |
| 10c | First Dam Canoe Challenge (page 5) | ☑ | 2026-12-22. Chris moved on to the next page. Photo is Mio Pond until there's one of the race (Sarah Vance took the one in the guide). To confirm with the chamber: the guide prints Cecilia Bugge's email as "cecilibugge", with no a |
| 10d | Luzerne Boardwalk (page 6) | ☑ | 2026-12-22. Chris approved it with Checkpoint 4. Main roads follow the printed map. Google Maps doesn't know Forest Road 3023, so directions go to where it leaves Galloway Road and the guide's steps cover the rest. The map script is `map-sources/census/drawing/boardwalk.py`. Photo added. To confirm with the ranger station: the boardwalk is open (a 2024 visitor review said part was blocked, a 2025 one said it was fixed and open) Fact checked 2026-12-22 against USGS maps, aerial photos and Forest Service records: roads, parking area and creek were right, and the trail just north of the parking area was moved to the Forest Service's line. Both maps now open whole on phones. Photo from Flickr, credited on the page (Section 6B). The one on the Luzerne Express Campground website is marked all rights reserved, so it wasn't used |
| 10e | Wolf Creek Trail System (page 8) | ☑ | 2026-12-22. Chris approved it with Checkpoint 4. All 10 posts and the miles between them are from the printed map and match the Forest Service trail data. The map script is `map-sources/census/drawing/wolf.py`. **To confirm with the chamber:** the guide says the County Road 602 trailhead is 2.0 miles east of Mio, but Google and the trail data both say 1.1, so the page leaves the distance out. The ranger station's info is on the page for questions; no flood note (Chris, 2026-12-22). No free photo of the trail itself exists, so the photo is the AuSable River (Section 6B) |
| 10f | Bull Gap Trail (page 9) | ☑ | 2026-12-22. Chris: "awesome job. Next". The trail line is the DNR's current data (98.5 miles; the page keeps the guide's 100). Parking lots 1 to 7 and the ATV, parking and GPS signs follow the printed map, and the directions were checked in Google Maps. The page asks for an ORV license and a trail permit, as the DNR does now; the guide only mentions a license. The Doll Road directions go to where the trail meets the road, because the DNR's own point is in the woods. The DNR's April 2026 map shows part of the south end closed for now; that stays off the page, like the Wolf Creek flood damage. The map script is `map-sources/census/drawing/bull.py`. In the same pass the AuSable, Luzerne and Wolf Creek maps got the signs the printed maps have. |
| 10g | Oscoda County ORV Trail & Route (page 10) | ☑ | 2026-12-22. Chris: "fantastic work. Yes keep going." The trails are the DNR's current data, checked against the printed map and the DNR's April 2026 map; every sign on the printed map is on ours. The page keeps the guide's miles (25, 15, 36 and 10). The guide asks for an ORV license; the DNR now asks for a trail permit too, so the page says both. **Not from the guide:** the DNR's Mio office for questions (these trails are on state land, so it's the DNR and not the ranger station), the name Miller Rd, and the "To Mio" and "To Fairview" arrows, because the printed map shows no town. The photo is riders on another trail in the same national forests (Section 6B). The map script is `map-sources/census/drawing/orv.py`. |
| 10h | Government & Township Offices (page 11) | ☑ | 2026-12-22. Chris: "I think it'll be good" after two changes, both made: Elmer Township's address and a line saying to call 911 in an emergency. That line sits alone at the bottom of the page so nobody taps it by accident (Chris, 2026-12-22). Every number and address is as printed except Elmer's, and both lists are in alphabetical order. **Elmer Township:** Chris says the building is empty. The guide prints 866 W. Kittle; the county's 2026 township list and its Elmer page both put the hall at 863, and the board posted minutes through September 2026, so the page uses 863 (Chris: "the correct address"). **To confirm with the chamber** (the page shows the guide's; the other is from oscodacountymi.com or the township's own site): Veteran's Affairs 989-786-0355 or 989-826-9500; Register of Deeds 989-826-1116 or 989-826-1110; Housing Dept 989-826-1123 or 989-826-1167; Clinton Township 4245 E. Abbey Road or 4232 N. Abbe Rd. (directions already go to 4232). The township map is new, from Census boundaries; the script is `map-sources/census/drawing/townships.py`. |
| 10i | Lodging & Campgrounds (page 12) | ☑ | 2026-12-22. Everything on page 12, grouped as printed, with links at the top to jump to each group. Lewiston Shady Acres and Mio Pine Acres are in two groups because the guide prints them twice. Email addresses are shown in full, because a bare "Email" link does nothing for people with no mail program (Chris found this); Membership's "send us an email" was fixed the same way. `Listings` now takes a website, an email and a second number, ready for Shopping. Photo: River Dune Campground, U.S. Forest Service. Chris decided on 2026-12-22: Gold Fox Lodge shows both numbers, its own website's (419) 672-8797 and the printed (703) 964-7533. Rainbow Resort uses its own website's details (7 cabins, rainbowresortmio2017@gmail.com, and no 800 number) instead of the guide's. Lewiston Shady Acres stays as printed; it's the chamber's to correct. The guide prints no website for Shayne's Place or the Luzerne Express campground, and Chris had both added; the campground's email from its own site went in too. **To tell the chamber:** Country Chalets' printed web address is now an online gambling site, so it's left off and must never be linked. Lewiston Shady Acres now goes by Black Dog Base Camp, same address, (734) 684-0084, blackdogbasecamp.com. AuSable View Lodge's printed web address no longer exists, so it's left off |
| 10j | Shopping (page 13) | ☑ | 2026-12-22. Every shop on page 13, grouped by town, with links at the top to jump to each town. They all stay whether or not a shop is open, because it's the chamber's list (Chris). The guide prints no websites or emails, so Chris asked for each shop's own: 16 websites and 14 emails were found and added. `lib/shopping.ts` says where each came from, and which addresses were left off because they're dead, for sale or someone else's. Chris opened the three on justplainbusiness.com himself and they're right. Photo: downtown Fairview. **Five corrected from the guide,** because Chris asked for whichever details could be verified: Auto Value is now Mio Parts City, 508 S. Morenci Ave., (989) 826-3237; Northstar Storage Barns is at 398 N. Mt. Tom Rd., not S.; Fairview Hardware is at 1509 N. Abbe Rd., not 1511; Family Bookshelf is at 1511 N. Abbe Rd., not 1510; Mr. Bill's Grocery goes by Mr. Bill's Market, (989) 406-0031, not 848-2300. **To tell the chamber:** those five, so the next printed guide has them right. Mio Parts City's website is dead (Chris opened it), so it's off this page and the member list |
| - | Member list (home page and Membership) | ☑ | 2026-12-22. Chris: only businesses and events in the visitors guide stay, plus Soady Poppers, Kindling Digital, DeerCamp, Lands of Nostalgia, Mio Flea Market and Mio Family Dentistry. He also took off Mio Moose Lodge and H&R Block. 16 are left; the note above the list in `lib/chamber.ts` has the rule. The line above the list on Membership no longer says they sponsor the fireworks (Chris) |
| - | Checkpoint 4 | ☑ | 2026-12-22. Chris called it done |
| 11 | Full check | ☑ | 2026-12-22. All 22 pages and Page not found, at phone (down to 320), tablet and computer width: the accessibility scan, contrast measured on the real background wherever the scan couldn't decide, keyboard, labels and reading order, reduced motion, every link, the form, the calendar's 2027 dates, type-check, lint, build and `site-check.py` all pass. **Fixed along the way:** four pages were missing their official web address; reduced motion now covers every animation; footer links, member names and the Volunteer email have taller tap areas; map keys stack on phones (Chris asked); the Contact and Membership cards and one long email on Shopping ran past their space on the narrowest phones; the canoe photo's description said two teams and shows three. **Not done:** listening to it in VoiceOver. No new test email was sent, because the form hasn't changed since the four Chris approved |
| - | Share pictures and Facebook covers | ☑ | 2026-12-22. Both come from the seal and its river. **Share pictures:** navy for the Visitors Guide, Events and each event page, light for the rest, because Chris liked both. **Covers:** navy and light, each with the tagline or with the name, in `~/Desktop/mio-chamber-of-commerce-marketing/facebook-cover-photos/`. They're sized from the cover space on the chamber's own Facebook page, on a computer and on a phone, and nothing sits where the profile picture goes. To change any of them, use `~/Desktop/mio-chamber-visitors-guide/share-picture-sources/` |
| 12 | Publish | ⊘ | 2026-12-22. Skipped: Chris publishes the site himself and doesn't need it walked through |
| - | ⚠️ M3 Vercel and publish | ⊘ | Part of Step 12 |
| 13 | The 15 QR codes | ☑ | Done 2026-12-30: a PNG and an SVG of each, in the `qr-codes` folder. Each one was scanned from the finished file and opens its live page |
| - | ⚠️ M4 Scan the codes | ☐ | |
| 14 | Wrap up | ☐ | |
