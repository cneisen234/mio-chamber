import type { ReactNode } from 'react';

const ICONS = {
  pin: (
    <>
      <path d="M12 21s-7-5.4-7-11a7 7 0 0114 0c0 5.6-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  shop: (
    <>
      <path d="M3 9l1-4h16l1 4M4 9v10a1 1 0 001 1h14a1 1 0 001-1V9M4 9h16" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  phone: <path d="M4 5h4l2 5-2.5 1.5a11 11 0 005 5L14 14l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 011-1z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  facebook: (
    <path
      fill="currentColor"
      stroke="none"
      d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z"
    />
  ),
  tasks: <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />,
  people: <path d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4zm6-3a3 3 0 10-2-5.24M7 8.76A3 3 0 105 6" />,
  tick: <path d="M20 6L9 17l-5-5" />,
  back: <path d="M15 5l-7 7 7 7" />,
  forward: <path d="M9 5l7 7-7 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  pause: <path d="M8 5v14M16 5v14" strokeWidth="4" />,
  play: <path d="M7 5l12 7-12 7z" fill="currentColor" />,
  outside: <path d="M14 5h5v5M19 5l-9 9M17 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V8a1 1 0 011-1h4" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

/** A line drawing, in the color of the words around it. `size`: in pixels. `line`: how thick its lines are, on its own grid of 24. */
export default function Icon({ name, size, line = 2 }: { name: IconName; size: number; line?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const DISCS = {
  audience: { shape: 'mb-5 size-14', icon: 26, line: 2 },
  contact: { shape: 'mb-4 size-14', icon: 26, line: 1.8 },
  role: { shape: 'mb-5 size-16', icon: 30, line: 1.8 },
};
const DISC_COLORS = {
  sky: 'bg-sky-soft text-sky-deep',
  green: 'bg-green-soft text-green-deep',
  navy: 'bg-navy-soft text-navy',
  navyOnSky: 'bg-sky-soft text-navy',
};

/** An icon on a soft round spot, over a card's title. */
export function IconDisc({ name, look, color }: { name: IconName; look: keyof typeof DISCS; color: keyof typeof DISC_COLORS }) {
  const { shape, icon, line } = DISCS[look];
  return (
    <div className={`flex items-center justify-center rounded-full ${shape} ${DISC_COLORS[color]}`}>
      <Icon name={name} size={icon} line={line} />
    </div>
  );
}
