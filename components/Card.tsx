import Link from 'next/link';
import type { ReactNode } from 'react';
import { beside } from '@/lib/links';

const CENTERED = 'flex flex-col items-center text-center';
const LOOKS = {
  small: 'p-6',
  medium: 'p-7',
  large: 'flex flex-col p-8',
  numbered: 'flex gap-4 p-7',
  centered: `p-7 ${CENTERED}`,
  middle: 'flex flex-col justify-center p-8',
  statement: 'flex flex-col justify-center p-8 text-center',
  contact: `px-4 py-7 sm:px-7 ${CENTERED}`,
  join: 'flex w-full flex-col items-center gap-4 px-4 py-8 sm:px-8',
  spotlight: 'relative overflow-hidden p-8 md:p-10',
  form: 'p-6 sm:p-9',
  stop: 'stop stop-plain',
  stopPhoto: 'stop stop-photo',
};

/** The paper card. With an `href` the whole card is the link, and it lifts. */
export default function Card({ look, href, children }: { look: keyof typeof LOOKS; href?: string; children: ReactNode }) {
  const className = `card ${LOOKS[look]}`;
  if (!href) return <div className={className}>{children}</div>;
  return (
    <Link href={href} {...beside(href)} className={className}>
      {children}
    </Link>
  );
}
