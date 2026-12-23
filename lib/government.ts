// Government & Township Offices: page 11 of the chamber's printed visitors guide.
// Names, addresses and numbers are as printed, with Elmer Township's address the one exception.
// `destination` is what Google Maps is asked for; each one was checked (December 2026).

import type { Listing } from "@/components/Listings";

export const countyOffices = {
  name: "Oscoda County Offices",
  address: "311 S. Morenci Ave., Mio, MI 48647",
  departments: [
    { name: "Animal Control", phone: "(989) 745-1910" },
    { name: "Building Dept", phone: "(989) 826-1164" },
    { name: "Clerk", phone: "(989) 826-1110" },
    { name: "Commissioners", phone: "(989) 826-1130" },
    { name: "Court Administrator", phone: "(989) 826-1107" },
    { name: "District Court", phone: "(989) 826-1106" },
    { name: "EMS", phone: "(989) 826-1131" },
    { name: "Equalization", phone: "(989) 826-1103" },
    { name: "Family Division", phone: "(989) 826-1115" },
    { name: "Friend of the Court", phone: "(989) 826-3548" },
    { name: "Housing Dept/EDC", phone: "(989) 826-1123" },
    { name: "Probate Court", phone: "(989) 826-1159" },
    { name: "Prosecuting Attorney", phone: "(989) 826-1120" },
    { name: "Register of Deeds", phone: "(989) 826-1116" },
    { name: "Sheriff", phone: "(989) 826-3214" },
    { name: "Treasurer", phone: "(989) 826-1113" },
    { name: "Veteran's Affairs", phone: "(989) 786-0355" },
  ],
};

export const townships: Listing[] = [
  { name: "Big Creek Township", address: "1175 W. Ryno Road, Luzerne, MI 48636", phone: "(989) 826-5992", destination: "Big Creek Township Hall, 1175 W. Ryno Road, Luzerne, MI 48636" },
  // Directions go to 4232 N. Abbe Rd., the address on the township's own site (clinton-township.org), across the road
  { name: "Clinton Township", address: "4245 E. Abbey Road, Comins, MI 48619", phone: "(989) 848-2729", destination: "Clinton Township, 4232 N Abbe Rd, Comins, MI 48619" },
  { name: "Comins Township", address: "2090 E. Miller Road, Fairview, MI 48621", phone: "(989) 848-5811", destination: "Comins Township Hall, 2090 E. Miller Road, Fairview, MI 48621" },
  // The guide prints 866, which isn't the hall. 863 is from the county's 2026 township list and its Elmer Township page (Chris, 2026-12-22).
  { name: "Elmer Township", address: "863 W. Kittle Road, Mio, MI 48647", phone: "(989) 370-6200", destination: "Elmer Township Hall, 863 W. Kittle Road, Mio, MI 48647" },
  { name: "Greenwood Township", address: "4030 Williams Road, Lewiston, MI 49756", phone: "(989) 786-7872", destination: "Greenwood Township Hall, 4030 Williams Road, Lewiston, MI 49756" },
  { name: "Mentor Township", address: "216 E. 10th Street, Mio, MI 48647", phone: "(989) 826-5414", destination: "Mentor Township Hall, 216 E. 10th Street, Mio, MI 48647" },
];

// Where each office and its name go on data/maps/drawn/townships.json
export const townshipSpots: { name: string; at: [number, number]; label: [number, number]; anchor?: "end" | "middle" }[] = [
  { name: "Greenwood", at: [112, 58], label: [87, 102], anchor: "middle" },
  { name: "Elmer", at: [298, 325], label: [284, 293], anchor: "middle" },
  { name: "Clinton", at: [464, 104], label: [486, 115] },
  { name: "Comins", at: [469, 266], label: [488, 243] },
  { name: "Big Creek", at: [281, 430], label: [269, 474], anchor: "middle" },
  { name: "Mentor", at: [353, 417], label: [375, 457] },
];
