import { type MapSign, SignShape } from './MapIcons';

/**
 * A map drawn in the site's own style. The shapes come from public Census and trail data,
 * already trimmed and scaled (data/maps/drawn). Everything scales together, so the same
 * drawing works small on a page and large in the full screen viewer.
 */
type Point = [number, number];
type Label = {
  text: string;
  at: Point;
  turn?: number;
  /** Where it goes when the map is small and its words are larger, if it won't fit at `at`. `null` leaves it off. */
  phone?: Point | null;
};

export type Drawing = {
  width: number;
  height: number;
  highway: string;
  main: string;
  local: string;
  creeks: string;
  river: string;
  water: string;
  trail: string;
  /** Other trails that meet this one */
  joins?: string;
  power?: string;
  /** Wider than a trail, so it's drawn as a double line */
  orv?: string;
  /** Motorcycle trails, drawn with dots. `plated` ones need a Secretary of State license. */
  moto?: string;
  plated?: string;
  /** The Michigan Cross Country Cycle Trail, a band under the trails it follows */
  cross?: string;
  boardwalk?: string;
  /** The way to drive there */
  route?: string;
};

type Props = {
  drawing: Drawing;
  /** A stop with a `sign` gets that in place of a dot */
  stops: { at: Point; pin: Point; sign?: MapSign }[];
  labels: { towns: Label[]; roads: Label[]; signs: Label[]; /** `minor` ones are left off when the map is small */
    places: (Label & { spot: Point; minor?: boolean; sign?: MapSign })[]; small?: Label[] };
  /** The scale: what it says, how long that is in the drawing's units, and where its right end goes if the corner is taken */
  scale: { text: string; length: number; right?: number; bottom?: number };
  /** Signs with no name or number. `minor` ones are left off when the map is small. */
  signs?: { sign: MapSign; at: Point; minor?: boolean }[];
  /** Where a road leaves the map */
  arrows?: { at: Point; turn: number }[];
  /** Where the north arrow goes, if the corner is taken */
  north?: Point;
};

export default function MapDrawing({ drawing: d, stops, labels, scale, signs = [], arrows = [], north: [nx, ny] = [40, d.height - 28] }: Props) {
  const right = scale.right ?? d.width - 40, bottom = scale.bottom ?? d.height - 26;
  return (
    <svg className="map-drawing" viewBox={`0 0 ${d.width} ${d.height}`} aria-hidden="true">
      <path className="map-local" d={d.local} />
      <path className="map-creek" d={d.creeks} />
      <path className="map-main" d={d.main} />
      <path className="map-highway" d={d.highway} />
      {arrows.map(({ at, turn }) => <path key={at.join()} className="map-arrow" d="M14 0L-8 -11V11z" transform={`translate(${at.join(' ')}) rotate(${turn})`} />)}
      {d.route && <path className="map-route" d={d.route} />}
      <path className="map-shallows" d={d.river + d.water} />
      <path className="map-river" d={d.river} />
      <path className="map-water" d={d.water} />
      {d.cross && <path className="map-cross" d={d.cross} />}
      {d.joins && <path className="map-joins" d={d.joins} />}
      {d.power && <path className="map-power" d={d.power} />}
      {d.orv && <OrvLine d={d.orv} />}
      {d.moto && <MotoLine d={d.moto} />}
      {d.plated && <MotoLine d={d.plated} plated />}
      <path className="map-trail" d={d.trail} />
      {d.boardwalk && <><path className="map-boards" d={d.boardwalk} /><path className="map-planks" d={d.boardwalk} /></>}

      {labels.roads.map((l) => <Name key={l.text + l.at[0]} label={l} look="map-road-name" />)}
      {labels.small?.map((l) => <Name key={l.text + l.at[0]} label={l} look="map-road-name is-small" />)}
      {labels.towns.map((l) => <Name key={l.text + l.at[0]} label={l} look="map-town" />)}
      {labels.signs.map(({ text, at: [x, y] }) => (
        <g key={`${x},${y}`}>
          <circle className="map-sign" cx={x} cy={y} r="13" />
          <text className="map-sign-text" x={x} y={y + 4.5}>{text}</text>
        </g>
      ))}

      {labels.places.map(({ spot, minor, sign, ...l }) => (
        <g key={l.text}>
          {sign
            ? <g transform={`translate(${spot.join(' ')})`}><SignShape sign={sign} /></g>
            : <rect className="map-place" x={spot[0] - 7} y={spot[1] - 7} width="14" height="14" rx="2.5" />}
          <Name label={l} look={`map-road-name is-place ${minor ? 'is-minor' : ''}`} />
        </g>
      ))}

      {signs.map(({ sign, at, minor }) => (
        <g key={at.join()} className={minor ? 'is-minor' : undefined} transform={`translate(${at.join(' ')})`}><SignShape sign={sign} /></g>
      ))}
      {stops.map(({ at, pin, sign }) => (
        <g key={at.join()}>
          <path className="map-stem" d={`M${at.join(' ')}L${pin.join(' ')}`} />
          {sign
            ? <g transform={`translate(${at.join(' ')})`}><SignShape sign={sign} /></g>
            : <circle className="map-spot" cx={at[0]} cy={at[1]} r="6" />}
        </g>
      ))}

      <path className="map-scale" d={`M${right - scale.length} ${bottom - 8}v8h${scale.length}v-8`} />
      <text className="map-road-name" x={right - scale.length / 2} y={bottom - 12}>{scale.text}</text>
      <path className="map-north" d={`M${nx} ${ny - 50}l10 28l-10 -7l-10 7z`} />
      <text className="map-road-name" x={nx} y={ny}>N</text>
    </svg>
  );
}

/** The line for an ORV route, here and in a map's key */
export function OrvLine({ d }: { d: string }) {
  return <><path className="map-orv" d={d} /><path className="map-orv-gap" d={d} /></>;
}

/** The line for a motorcycle trail, here and in a map's key */
export function MotoLine({ d, plated }: { d: string; plated?: boolean }) {
  const look = plated ? 'map-moto is-plated' : 'map-moto';
  return <><path className={look} d={d} /><path className={`${look} is-dots`} d={d} /></>;
}

function Name({ label: { text, at, turn = 0, phone }, look }: { label: Label; look: string }) {
  const name = (spot: Point, when = '', angle = turn) => (
    <text className={`${look} ${when}`} transform={`translate(${spot.join(' ')}) rotate(${angle})`}>{text}</text>
  );
  if (phone === undefined) return name(at);
  return <>{name(at, 'when-large')}{phone && name(phone, 'when-phone')}</>;
}
