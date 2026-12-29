// What goes on the guide's maps. Every place is in the units of its drawing (data/maps/drawn).

import type { Amenity, MapSign } from "@/components/MapIcons";

export type Point = [number, number];

export type MapStop = {
  name: string;
  /** About the stop, in words or as signs */
  offers?: string;
  has?: Amenity[];
  /** Marks the spot in place of a dot */
  sign?: MapSign;
  at: Point;
  /** Where its number goes */
  pin: Point;
  directions?: string;
};

/** A GPS file to download. `minor` ones repeat a file that's already on the map, and are left off when it's small. */
export type MapFile = { name: string; href: string; at: Point; minor?: boolean };

/** A sign with no name or number. `minor` ones are left off when the map is small. */
export type SignSpot = { sign: MapSign; at: Point; minor?: boolean };

/** Where a road leaves the map */
export type Arrow = { at: Point; turn: number };

export type MapLabel = {
  text: string;
  at: Point;
  turn?: number;
  /** Where it goes when the map is small and its words are larger, if it won't fit at `at`. `null` leaves it off. */
  phone?: Point | null;
};

export type MapLabels = {
  towns: MapLabel[];
  roads: MapLabel[];
  signs: MapLabel[];
  /** `minor` ones are left off when the map is small */
  places: (MapLabel & { spot: Point; minor?: boolean; sign?: MapSign })[];
  small?: MapLabel[];
};
