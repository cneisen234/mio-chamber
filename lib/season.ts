// The picture for each month: that month's events from the calendar, and the season.

export type Season = {
  name: string;
  /** From the Visitors Guide's lists for each season */
  toDo: string;
  /** What the picture shows, for someone who can't see it */
  alt: string;
  /** An evening scene: its sky is dark */
  night?: true;
};

const seasons: Season[] = [
  { name: "January", toDo: "Cross-country skiing & snowshoeing", alt: "A log cabin in the snow beside the river, with skis by the door and smoke from the chimney" },
  { name: "February", toDo: "Ice fishing on area lakes", alt: "Someone ice fishing beside a small blue shanty while snow falls" },
  { name: "March", toDo: "Cozy small-town shopping & dining", alt: "Sap buckets on maple trees and steam rising from a sugar shack, with the snow melting" },
  { name: "April", toDo: "Trout opener on the AuSable River", alt: "An angler standing in the river, casting a fly line on a spring day" },
  { name: "May", toDo: "Kirtland's Warbler tours from the Mio Ranger Station", alt: "An American flag and a Kirtland's Warbler singing on top of a jack pine, with white trilliums below" },
  { name: "June", toDo: "Kayak, canoe & tube floats down the AuSable", alt: "An old blue tractor driving past wild irises on the riverbank" },
  { name: "July", toDo: "Fishing Mio Pond and the river below the dam", alt: "Fireworks over the water at night, with a cheering crowd on the bank and canoes racing by", night: true },
  { name: "August", toDo: "Camping, hiking & ORV riding", alt: "Two canoes passing tents and a campfire on the riverbank" },
  { name: "September", toDo: "Amish country shops in Mio & Fairview", alt: "Hay bales and corn shocks by the river, with geese flying over and the first red leaves" },
  { name: "October", toDo: "Peak color drives through the north woods", alt: "Quilts on a line and pumpkins on the riverbank, among trees in full fall color" },
  { name: "November", toDo: "Firearm & archery deer season", alt: "A tractor pulling a lit Christmas float through the first snow, with a buck looking on", night: true },
  { name: "December", toDo: "Snowmobiling the county trail network", alt: "Carolers in the snow around a tall lit Christmas tree", night: true },
];

/** January is 1. */
export const season = (month: number) => seasons[month - 1];

export const seasonPicture = (month: number, size = "") => `/photos/scenes/${season(month).name.toLowerCase()}${size}.webp`;
