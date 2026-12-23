// The Lakes page: page 15 of the chamber's printed visitors guide, every place to get to
// the water on it. Names, roads and what each has are as printed. `destination` is what
// Google Maps is asked for; each one was checked against the lake it belongs to (December 2026).

import type { ListingGroup, Listing } from "@/components/Listings";

export const activities = ["Swimming", "Camping", "Fishing", "Boating"] as const;
export type Activity = (typeof activities)[number];
export type LakeAccess = Listing & { activities: Activity[] };
export type Lake = Omit<ListingGroup, "items"> & { items: LakeAccess[] };

const camp10 = "Camp 10 Bridge Boat Launch, Mio, MI 48647";

export const lakes: Lake[] = [
  {
    heading: "AuSable River",
    items: [
      // The guide prints no road. This is from bigcreektownship.com (Recreation, Joseph Pillars Park),
      // and the spot is its parking lot, found on USGS aerial photos.
      { name: "Joseph Pillars Park", address: "West side of M-33, just north of the river, Mio", note: "ADA compliant fishing pier.", destination: "44.66166,-84.12901", activities: ["Fishing"] },
      { name: "Parmalee Bridge", address: "County Road 489, Luzerne", note: "Rustic campground and canoe launch.", destination: "Parmalee Bridge State Forest Campground, Luzerne, MI 48636", activities: ["Camping", "Boating"] },
      { name: "Big Creek Township", address: "Deeter Road, Luzerne", note: "Rustic camping, picnic area, pavilion and canoe launch.", destination: "Luzerne Park Boat Ramp, Luzerne, MI 48636", activities: ["Camping", "Boating"] },
      { name: "Camp 10 Bridge", address: "Camp 10 Bridge Rd.", note: "Fishing piers and boat launch.", destination: camp10, activities: ["Fishing", "Boating"] },
    ],
  },
  {
    heading: "Bass Lake",
    items: [{ name: "Clinton Township Park", address: "Saddleback Lake Rd., Comins", note: "Picnic area, swimming and boat ramp.", destination: "44.8256,-83.9986", activities: ["Swimming", "Boating"] }],
  },
  {
    heading: "Big Creek",
    items: [{ name: "Luzerne Boardwalk and road crossings", address: "Mainstream, West Branch and East Branch, Luzerne area", note: "Fishing and fly fishing.", destination: "Luzerne Boardwalk, Luzerne, MI 48636", activities: ["Fishing"] }],
  },
  {
    heading: "Island Lake",
    items: [{ name: "Federal campground and day use area", address: "County Road 486 (Loon Lake Loop)", note: "Swimming, boating, picnic area and camping.", destination: "Island Lake Campground, Rose City, MI 48654", activities: ["Swimming", "Camping", "Boating"] }],
  },
  {
    heading: "Loon Lake",
    items: [{ name: "Loon Lake Loop", address: "Off M-33", note: "Picnic area and swimming.", destination: "Loon Lake, 238 Loon Lake Trail, Rose City, MI 48654", activities: ["Swimming"] }],
  },
  {
    heading: "Mack Lake",
    items: [{ name: "Forest Service park", address: "County Road 489, Mio", note: "Rustic camping, fishing and boating.", destination: "Mack Lake ORV Campground, Mio, MI 48647", activities: ["Camping", "Fishing", "Boating"] }],
  },
  {
    heading: "McCollum Lake",
    items: [{ name: "Boat access", address: "McCollum Lake Rd., Curran", note: "Boat launch, swimming, fishing and rustic camping.", destination: "McCollum Lake State Forest Campground, Curran, MI 48728", activities: ["Swimming", "Camping", "Fishing", "Boating"] }],
  },
  {
    heading: "Mio Pond",
    detail: "Mio Hydro Electric Dam backwaters",
    items: [
      { name: "Oscoda County Park", address: "Jay Smith Drive, Mio", note: "Rustic and improved campsites, horseshoe pits, volleyball courts, swimming and pavilion.", destination: "Oscoda County Park, 1110 Jay Smith Dr, Mio, MI 48647", activities: ["Swimming", "Camping"] },
      { name: "End of Pond Drive", address: "Mio", note: "Camping, fishing piers, picnic area and boat launch.", destination: "Mio T-dock Fishing Access, Mio, MI 48647", activities: ["Camping", "Fishing", "Boating"] },
      { name: "End of Gerber Rd.", address: "Mio", note: "Rustic camping, picnic area and swimming.", destination: "44.6634,-84.1475", activities: ["Swimming", "Camping"] },
      { name: "Camp 10 Bridge", address: "Camp 10 Bridge Rd.", note: "Fishing piers, boat launch and picnic area.", destination: camp10, activities: ["Fishing", "Boating"] },
    ],
  },
  {
    heading: "Muskrat Lake",
    items: [{ name: "DNR park", address: "Helmer Lake Road, Mio", note: "Swimming beach, fishing, boating, rustic campsites and picnic area.", destination: "Muskrat Lake State Forest Campground, Lewiston, MI 49756", activities: ["Swimming", "Camping", "Fishing", "Boating"] }],
  },
  {
    heading: "Perry Lakes",
    items: [{ name: "Comins Township Park", address: "Reber Rd., Fairview", note: "Swimming beach, day park with pavilion and boat launch.", destination: "Perry Lakes Boat Launch, Fairview, MI 48621", activities: ["Swimming", "Boating"] }],
  },
  {
    heading: "Smith Lake",
    items: [{ name: "Smith Lake Park", address: "Caldwell Road, Mio", note: "County day park, picnic area with pavilion, swimming beach and playground.", destination: "Smith Lake Park, 1701 Caldwell Rd, Mio, MI 48647", activities: ["Swimming"] }],
  },
  {
    heading: "Tee Lake",
    items: [{ name: "DNR access and park", address: "Milkie Way Dr., Lewiston", note: "Boat dock and ramp.", destination: "44.841645,-84.293701", activities: ["Boating"] }],
  },
  {
    heading: "Wagner Lake",
    items: [{ name: "Forest Service rustic camping area", address: "Wagner Lake Rd., Mio", note: "Rustic camping, swimming and fishing.", destination: "Wagner Lake Campground, Rose City, MI 48654", activities: ["Swimming", "Camping", "Fishing"] }],
  },
];
