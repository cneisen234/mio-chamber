import type { ReactNode } from 'react';
import { ACCENTS } from '@/lib/accents';

const LOOKS = {
  season: 'mt-2 text-4xl md:text-6xl text-balance',
  month: 'mb-3 font-marker text-6xl md:text-7xl',
  page: 'text-4xl md:text-6xl',
  marker: 'font-marker text-5xl md:text-7xl',
  volunteer: 'mb-5 text-4xl md:text-5xl',
  guide: 'mt-2 text-5xl md:text-7xl',
  guideLong: 'mt-2 text-4xl sm:text-5xl md:text-6xl text-balance',
  event: 'mt-2 text-4xl md:text-6xl text-balance',
  bank: 'bank-title',
  section: 'text-3xl md:text-4xl',
  bandWithText: 'mb-4 text-3xl md:text-4xl',
  bandUnderMarker: 'mb-3 text-3xl md:text-4xl',
  bandAlone: 'mb-6 text-3xl md:text-4xl',
  banner: 'mb-5 text-3xl md:text-5xl',
  thanks: 'mb-4 max-w-xl text-3xl md:text-4xl',
  form: 'mb-7 text-2xl md:text-3xl',
  warbler: 'mt-2 mb-4 text-3xl md:text-5xl text-balance',
  panel: 'mb-4 text-2xl md:text-3xl',
  audience: 'mb-3 text-2xl',
  fact: 'text-xl md:text-2xl',
  stop: 'text-lg md:text-xl',
  card: 'mb-2 text-xl',
  numbered: 'mb-1.5 text-xl',
  list: 'mb-4 text-xl',
  ruled: 'mb-4 border-b border-border pb-3 text-xl',
  ruledSmall: 'mb-4 border-b border-border pb-3 text-lg',
  row: 'text-xl',
};

const COLORS = { bone: 'text-bone', greenInk: 'text-green-ink', inherit: 'text-inherit', green: ACCENTS.green.text, sky: ACCENTS.sky.text, navy: ACCENTS.navy.text };

type Props = {
  as: 'h1' | 'h2' | 'h3';
  look: keyof typeof LOOKS;
  color?: keyof typeof COLORS;
  /** For a title a section is named by */
  id?: string;
  children: ReactNode;
};

/** Every title on the site. `look`: its size, and the room around it. */
export default function Title({ as: Tag, look, color = 'navy', id, children }: Props) {
  return (
    <Tag id={id} className={`${LOOKS[look]} ${COLORS[color]}`}>
      {children}
    </Tag>
  );
}
