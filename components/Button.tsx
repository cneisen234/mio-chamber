import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { beside } from '@/lib/links';

const LOOKS = { navy: 'btn-primary', green: 'btn-green', outline: 'btn-outline', cream: 'btn-cream', lime: 'btn-lime' };

type Pressed = Omit<ComponentProps<'button'>, 'className'>;
type Goes = Omit<ComponentProps<typeof Link>, 'className' | 'href'> & { href: string };

type Props = {
  look?: keyof typeof LOOKS;
  small?: boolean;
  /** As wide as what it's in: always, or only on a phone. */
  wide?: 'always' | 'phone';
} & (Pressed | Goes);

/** Every button on the site. With an `href` it goes to a page, or calls. `cream`: on navy. */
export function Button({ look = 'navy', small = false, wide, ...rest }: Props) {
  const className = `btn ${LOOKS[look]} ${small ? 'text-sm' : 'text-base'} ${wide ? 'w-full' : ''} ${wide === 'phone' ? 'sm:w-auto' : ''}`;
  return 'href' in rest ? <Link {...rest} {...beside(rest.href)} className={className} /> : <button type="button" {...rest} className={className} />;
}

const ROWS = { plain: '', wrap: 'flex-wrap', center: 'sm:flex-wrap sm:justify-center items-center' };

/** Buttons beside each other, or under each other on a phone. */
export function ButtonRow({ look = 'plain', children }: { look?: keyof typeof ROWS; children: ReactNode }) {
  return <div className={`flex flex-col gap-4 sm:flex-row ${ROWS[look]}`}>{children}</div>;
}

const LINK_LOOKS = {
  strong: 'link-strong',
  call: 'link-strong whitespace-nowrap',
  row: 'listing-link',
  contact: 'contact-line',
  underlined: 'underline',
  whole: 'underline whitespace-nowrap',
  breaks: 'underline break-words',
  member: 'tap-area font-semibold text-sky-ink hover:underline',
  inText: 'font-semibold text-navy hover:underline',
  marked: 'tap-area inline-flex items-center gap-1.5 text-sm font-semibold text-green-ink hover:underline',
  onNavy: 'tap-area font-semibold text-bone hover:underline',
  footer: 'tap-area text-bone opacity-72 transition-colors hover:underline',
  footerMarked: 'tap-area inline-flex items-center gap-1.5 font-semibold text-green hover:underline',
  credit: 'tap-area text-green transition-colors hover:underline',
};

/** A link in a text or on a line of its own. */
export function TextLink({ look, ...rest }: { look: keyof typeof LINK_LOOKS } & Goes) {
  return <Link {...rest} {...beside(rest.href)} className={LINK_LOOKS[look]} />;
}
