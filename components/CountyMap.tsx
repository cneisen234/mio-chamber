import map from '@/data/maps/drawn/townships.json';
import type { Point } from '@/lib/maps';

export type Town = { name: string; at: Point; label: Point; anchor?: 'middle' };

/** A small picture of the county divided into its townships, with its highways, the AuSable River and the towns a list covers. */
export default function CountyMap({ towns, label }: { towns: Town[]; label: string }) {
  return (
    <svg className="map-drawing township-map" viewBox={`0 0 ${map.width} ${map.height}`} role="img" aria-label={label}>
      <path className="county-line" d={map.border} />
      <path className="map-main" d={map.main} />
      <path className="map-highway" d={map.highway} />
      <path className="map-shallows" d={map.river + map.water} />
      <path className="map-river" d={map.river} />
      <path className="map-water" d={map.water} />
      {towns.map(({ name, at, label: [x, y], anchor }) => (
        <g key={name}>
          <circle className="map-spot" cx={at[0]} cy={at[1]} r="10" />
          <text className="map-town" x={x} y={y} style={{ textAnchor: anchor ?? 'start' }}>{name}</text>
        </g>
      ))}
    </svg>
  );
}
