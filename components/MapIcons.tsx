import type { ReactNode } from 'react';

/**
 * The signs on the guide's maps and in its lists, the same ones the printed maps use.
 * Each is drawn around 0, 0 and is 24 across, so it can sit anywhere on a map or in its key.
 */
export type MapSign =
  | 'restrooms' | 'canoe' | 'ramp' | 'camp' | 'picnic' | 'fishing' | 'overlook' | 'fee'
  | 'ranger' | 'trailhead' | 'parking' | 'bridge' | 'light' | 'atv' | 'orv' | 'moto' | 'plated' | 'gps';

/** What a stop can have, and what each sign means */
const AMENITIES = {
  restrooms: 'Restrooms',
  canoe: 'Canoe access',
  ramp: 'Boat ramp',
  camp: 'Campsites',
  picnic: 'Picnic area',
  fishing: 'Fishing access',
  overlook: 'Scenic overlook',
  fee: 'Fee site',
} satisfies Partial<Record<MapSign, string>>;
export type Amenity = keyof typeof AMENITIES;

const line = (d: string, width: number) => <path d={d} strokeWidth={width} />;
const solid = (d: string) => <path className="is-solid" fillRule="evenodd" d={d} />;
const dot = (cx: number, cy: number, r: number) => <circle className="is-solid" cx={cx} cy={cy} r={r} />;

const rider = (
  <>
    {dot(0.6, -8.2, 2)}
    {line('M-3.4-2.2L-1.6-5L3.2-3.8', 2.3)}
    {solid('M-9.4-1.8C-6-2.9-2.4-1.9 0-2.1C1.6-2.3 2.9-3 4-3.2L4.6-.6L1.6 3.8H-2.6L-4.6.4z')}
    {line('M3.9-4.7L6.8 5.2', 1.8)}
    <circle className="is-wheel" cx="-6.6" cy="5.2" r="2.9" />
    <circle className="is-wheel" cx="6.8" cy="5.2" r="2.9" />
  </>
);

const shapes: Record<MapSign, ReactNode> = {
  restrooms: <>{dot(-5.2, -6.3, 1.9)}{solid('M-7.9-3.4h5.4v5.4h-1.1v6h-3.2v-6h-1.1z')}{dot(5.2, -6.3, 1.9)}{solid('M3.7-3.4h3L9 3.2H7.2V8H3.2V3.2H1.4z')}{line('M0-8.2V8.2', 1.1)}</>,
  canoe: <>{dot(-1.2, -6.2, 2)}{line('M-1.6-3L-1.2 1M-1.3-2.6L3.4-.6', 2.3)}{line('M4.7-6.6L2 5.6', 1.4)}{solid('M-10.2.8C-7 2.6 7 2.6 10.2.8C9.6 5 7.4 6.6 4.6 6.6H-4.6C-7.4 6.6-9.6 5-10.2.8z')}</>,
  ramp: <>{solid('M-9.6-4.4H2.4L9.6-5.6C8.6-1.6 6.4.4 3.2.4H-7.6C-9-.6-9.6-2.4-9.6-4.4z')}{line('M-5.4-4.6L-3.6-7.8H.4', 1.6)}{dot(-2.2, 3.2, 1.9)}{line('M-10 8.2L10 3.4', 1.9)}</>,
  camp: <>{solid('M0-6.4L9.4 7H3.2L0 1.4L-3.2 7H-9.4z')}{line('M-1.6-8.6L0-6.2L1.6-8.6', 1.5)}</>,
  picnic: line('M-6.4-5H6.4M-9.6.4H9.6M-3.6-4.6L-7 7M3.6-4.6L7 7', 2.2),
  fishing: <>{solid('M-9.8 1.4C-6.6-3.4 1-4 4.6.4L9.4-3V5.8L4.6 2.4C1 6.8-6.6 6.2-9.8 1.4zM-6 .1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z')}{line('M-7.6-8.4C-2-9.4 3-8 5.4-4.4', 1.3)}</>,
  overlook: <>{solid('M-9.6-4.2H-5L-3.4-6.8H3.4L5-4.2H9.6V7H-9.6zM0-2.4a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6z')}{dot(0, 1.4, 1.9)}</>,
  fee: line('M4.4-4.2C3.4-6-3.9-6.6-4.2-2.9C-4.4.9 4.6-.8 4.6 3.2C4.5 6.8-3.6 6.4-4.8 4M0-8.6V8.6', 2.2),
  ranger: <>{solid('M3.4-7.4L10.8-1.2H9.2V7.6H5V2.6H1.8V7.6H-2.4V-1.2H-4z')}{dot(-7.4, -2.4, 1.7)}{solid('M-9.7.2h4.6v4h-1v3.4h-2.6V4.2h-1z')}</>,
  trailhead: <>{line('M-9.2-5.4H-2.8M-6-5.4V5.6M-.4-5.4V5.6M4.6-5.4V5.6M-.4 0H4.6', 2.1)}{solid('M7-3.8L11 0L7 3.8z')}</>,
  parking: line('M-3.4 7v-14h4.2a4.3 4.3 0 0 1 0 8.6h-4.2', 2.8),
  bridge: <>{line('M-9.8 2C-5-3 5-3 9.8 2', 2.6)}{line('M-9.8-4.2C-5-9.2 5-9.2 9.8-4.2', 1.8)}{line('M-9.5-4V1.5M-3.4-7V-1.4M3.4-7V-1.4M9.5-4V1.5', 1.7)}{line('M-9 7.2q2.25-2 4.5 0t4.5 0t4.5 0t4.5 0', 1.8)}</>,
  light: (
    <>
      <rect className="is-solid" x="-4.6" y="-9.2" width="9.2" height="18.4" rx="3" />
      <circle cy="-5.4" r="1.9" className="light-stop" />
      <circle r="1.9" className="light-wait" />
      <circle cy="5.4" r="1.9" className="light-go" />
    </>
  ),
  atv: (
    <>
      {dot(-0.6, -7.7, 2.1)}
      {line('M-3.6-1.2L-1.8-4.6L2.9-3.2', 2.2)}
      {solid('M-10.2 2.6C-9.8-.2-8-1.3-5.2-1.1L.6-.9L3.4-3C6.7-2.7 9.6-.9 10.2 2.6L6.5 1.5L3 4.6H-3L-6.5 1.5Z')}
      <circle className="is-wheel" cx="-6.2" cy="5.6" r="2.45" />
      <circle className="is-wheel" cx="6.2" cy="5.6" r="2.45" />
    </>
  ),
  orv: (
    <>
      {line('M3-1.6L1.2-7.6H-9V-1.6', 1.7)}
      {dot(-3.2, -3.7, 1.7)}
      {solid('M-10.5-1.5H8.2C9.7-1.5 10.5-.6 10.5.7V4.7H-10.5z')}
      <circle className="is-wheel" cx="-5.9" cy="5.4" r="2.7" />
      <circle className="is-wheel" cx="5.9" cy="5.4" r="2.7" />
    </>
  ),
  moto: rider,
  /** A motorcycle trail that needs a Secretary of State license */
  plated: rider,
  gps: <>{solid('M0 5.4c-3-3.6-5-5.9-5-8.7a5 5 0 0 1 10 0c0 2.8-2 5.1-5 8.7zM0-5.3a2 2 0 1 0 0 4 2 2 0 0 0 0-4z')}{line('M-6 8.3h12', 2)}</>,
};

export function SignShape({ sign }: { sign: MapSign }) {
  return (
    <g className={`map-icon is-${sign}`}>
      <rect className="is-board" x="-12" y="-12" width="24" height="24" rx="5" />
      {shapes[sign]}
    </g>
  );
}

/** A line as it's drawn on the map, for its key */
export const KeyLine = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 34 16" aria-hidden="true">{children}</svg>;

/** A sign on its own, for a map's key or a list */
export function KeySign({ sign }: { sign: MapSign }) {
  return <svg viewBox="-12 -12 24 24" className="map-key-sign" aria-hidden="true"><SignShape sign={sign} /></svg>;
}

/** What a stop has, each with its sign */
export function Amenities({ has }: { has: Amenity[] }) {
  return (
    <ul role="list" className="amenities">
      {has.map((a) => <li key={a}><KeySign sign={a} />{AMENITIES[a]}</li>)}
    </ul>
  );
}
