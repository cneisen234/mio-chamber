// Who to ask about a trail.

export type Office = { name: string; page: string; address: string; phone: string };

/** For trails in the national forest. The address and phone are from the Forest Service's page for the station. */
export const rangerStation: Office = {
  name: "Mio Ranger Station",
  page: "https://www.fs.usda.gov/r09/huron-manistee/offices/mio-ranger-station-and-district",
  address: "107 McKinley Road, Mio, MI 48647",
  phone: "(989) 826-3252",
};

/** For trails in the state forest. The address and phone are from the DNR's list of forestry offices. */
export const dnrOffice: Office = {
  name: "DNR Mio Field Office",
  page: "https://www.michigan.gov/dnr/about/contact/forestry",
  address: "191 S. Mt. Tom Road, Mio, MI 48647",
  phone: "(989) 826-3211",
};
