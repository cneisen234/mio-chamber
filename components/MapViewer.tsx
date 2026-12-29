'use client';

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import type { MapFile, MapStop, Point } from '@/lib/maps';
import { Button } from './Button';
import Icon, { type IconName } from './Icon';
import { Amenities, SignShape } from './MapIcons';
import { useDialog } from './use-dialog';

type Props = {
  title: string;
  size: { width: number; height: number };
  stops: MapStop[];
  files?: MapFile[];
  /** The drawing, shown on the page and again in the full screen map */
  children: ReactNode;
};

const MOST = 4; // times the size that fills the screen
const CLOSE = 0.75; // pixels to each of the drawing's units: close enough to read every name

/**
 * A map on the page, with a full screen version to zoom, move around and tap the stops.
 * Both always open showing the whole map, on every screen. Tapping a stop zooms in on it.
 */
export default function MapViewer({ title, size, stops, files = [], children }: Props) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDialog(open, close, dialog);

  const show = (stop: number | null) => {
    setChosen(stop);
    setOpen(true);
  };

  const sheet = (pick: (i: number) => void, onPage = false) => (
    <>
      {children}
      {stops.map((s, i) => (
        <button
          key={s.name}
          type="button"
          className="map-pin"
          style={{ left: `${(s.pin[0] / size.width) * 100}%`, top: `${(s.pin[1] / size.height) * 100}%` }}
          aria-label={`${i + 1}, ${s.name}`}
          aria-pressed={onPage ? undefined : chosen === i}
          // On the page, the full screen button and the list below do the same job by keyboard
          tabIndex={onPage ? -1 : undefined}
          onClick={() => pick(i)}
        >
          {i + 1}
        </button>
      ))}
      {files.map((f) => (
        <a
          key={f.at.join()}
          href={f.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`map-file ${f.minor ? 'is-minor' : ''}`}
          style={{ left: `${(f.at[0] / size.width) * 100}%`, top: `${(f.at[1] / size.height) * 100}%` }}
          aria-label={`Download the GPS file for ${f.name}`}
          tabIndex={onPage || f.minor ? -1 : undefined}
        >
          <svg viewBox="-12 -12 24 24" aria-hidden="true"><SignShape sign="gps" /></svg>
        </a>
      ))}
    </>
  );

  return (
    <>
      <div className="map-frame">
        <div className="map-sheet" style={{ aspectRatio: `${size.width} / ${size.height}` }}>
          {sheet(show, true)}
          {/* Tapping anywhere else on the map opens it too. The button below does this by keyboard. */}
          <button type="button" className="map-tap" tabIndex={-1} aria-label={`View the ${title} map full screen`} onClick={() => show(null)} />
        </div>
      </div>
      <div className="map-open">
        <Button onClick={() => show(null)}>View the map full screen</Button>
      </div>

      {open && (
        <div ref={dialog} className="map-full" role="dialog" aria-modal="true" aria-label={`${title} map`}>
          <FullMap size={size} focus={chosen === null ? null : stops[chosen].at} onClose={close}>
            {sheet(setChosen)}
          </FullMap>
          <div className="map-card" aria-live="polite">
            {chosen === null ? (
              <p>Tap a number to see what&apos;s there.</p>
            ) : (
              <>
                <span className="map-number" aria-hidden="true">{chosen + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="map-card-name">{stops[chosen].name}</p>
                  {stops[chosen].offers && <p>{stops[chosen].offers}</p>}
                  {stops[chosen].has && <Amenities has={stops[chosen].has} />}
                </div>
                {stops[chosen].directions && (
                  <Button look="lime" href={stops[chosen].directions}>Get directions</Button>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/** The part that zooms. It scrolls like any page, so swiping and the arrow keys just work. */
function FullMap({ size, focus, onClose, children }: { size: Props['size']; focus: Point | null; onClose: () => void; children: ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState<'in' | 'out' | null>(null);

  /** Zoom to a width, keeping whatever is at x, y on the screen where it is. */
  const zoomTo = useCallback((width: number, x?: number, y?: number) => {
    const box = scroller.current, map = sheet.current;
    if (!box || !map) return;
    const { clientWidth: w, clientHeight: h } = box;
    const least = Math.min(w, (h * size.width) / size.height); // the whole map
    const most = Math.max(w, (h * size.width) / size.height) * MOST;
    const next = Math.min(most, Math.max(least, width));
    const before = map.getBoundingClientRect(), frame = box.getBoundingClientRect();
    const px = x ?? w / 2, py = y ?? h / 2;
    const fx = (px - (before.left - frame.left)) / before.width;
    const fy = (py - (before.top - frame.top)) / before.height;
    map.style.width = `${next}px`;
    box.scrollLeft = fx * next + map.offsetLeft - px;
    box.scrollTop = (fy * next * size.height) / size.width + map.offsetTop - py;
    setEdge(next >= most ? 'in' : next <= least ? 'out' : null);
  }, [size]);

  const centerOn = useCallback(([x, y]: Point) => {
    const box = scroller.current, map = sheet.current;
    if (!box || !map) return;
    const scale = map.offsetWidth / size.width;
    box.scrollLeft = map.offsetLeft + x * scale - box.clientWidth / 2;
    box.scrollTop = map.offsetTop + y * scale - box.clientHeight / 2;
  }, [size]);

  // Open on the whole map. Choosing a stop zooms in on it, unless the map is already close.
  const [x, y] = focus ?? [];
  useEffect(() => {
    if (x === undefined || y === undefined) return zoomTo(0);
    if ((sheet.current?.offsetWidth ?? 0) >= size.width * CLOSE) return;
    zoomTo(size.width * CLOSE);
    centerOn([x, y]);
  }, [x, y, zoomTo, centerOn, size]);

  // Pinch to zoom, and dragging with a mouse
  useEffect(() => {
    const box = scroller.current, map = sheet.current;
    if (!box || !map) return;
    let spread = 0, start = 0;
    const gap = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const touchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) [spread, start] = [gap(e.touches), map.offsetWidth];
    };
    const touchMove = (e: TouchEvent) => {
      if (e.touches.length !== 2 || !spread) return;
      e.preventDefault();
      const r = box.getBoundingClientRect(), [a, b] = [e.touches[0], e.touches[1]];
      zoomTo((start * gap(e.touches)) / spread, (a.clientX + b.clientX) / 2 - r.left, (a.clientY + b.clientY) / 2 - r.top);
    };
    let from: { x: number; y: number; left: number; top: number } | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || (e.target as Element).closest('button, a')) return;
      from = { x: e.clientX, y: e.clientY, left: box.scrollLeft, top: box.scrollTop };
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (from) box.scrollTo(from.left - e.clientX + from.x, from.top - e.clientY + from.y);
    };
    const up = () => { from = null; };
    box.addEventListener('touchstart', touchStart, { passive: true });
    box.addEventListener('touchmove', touchMove, { passive: false });
    box.addEventListener('pointerdown', down);
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);
    return () => {
      box.removeEventListener('touchstart', touchStart);
      box.removeEventListener('touchmove', touchMove);
      box.removeEventListener('pointerdown', down);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerup', up);
      box.removeEventListener('pointercancel', up);
    };
  }, [zoomTo]);

  const step = (by: number) => zoomTo((sheet.current?.offsetWidth ?? 0) * by);

  return (
    <>
      <div className="map-tools">
        <MapTool icon="close" label="Close the map" onClick={onClose} />
        <MapTool icon="plus" label="Zoom in" done={edge === 'in'} onClick={() => step(1.5)} />
        <MapTool icon="minus" label="Zoom out" done={edge === 'out'} onClick={() => step(1 / 1.5)} />
      </div>
      <div ref={scroller} className="map-room" role="region" aria-label="Map, use the arrow keys to move around" tabIndex={0}>
        <div ref={sheet} className="map-sheet" style={{ aspectRatio: `${size.width} / ${size.height}` }}>{children}</div>
      </div>
    </>
  );
}

/** `done`: it can't go any further. */
function MapTool({ icon, label, done, onClick }: { icon: IconName; label: string; done?: boolean; onClick: () => void }) {
  return (
    <button type="button" className="map-tool" aria-label={label} aria-disabled={done} onClick={onClick}>
      <Icon name={icon} size={22.4} line={2.5} />
    </button>
  );
}
