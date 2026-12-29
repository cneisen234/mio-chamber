'use client';

import { eventDateParts, fullDates, getNextDates } from '@/lib/calendar';
import { Button } from './Button';
import { useToday } from './use-today';

type Props = {
  drawn: string;
  slug: string;
  directions: { href: string; label: string };
  /** With no photo above it to stand on */
  alone: boolean;
};

/** The calendar's navy pill, grown up: when and where an event is next. */
export default function EventBanner({ drawn, slug, directions, alone }: Props) {
  const next = getNextDates(slug, useToday(drawn));
  if (!next) return null;
  const { month, day } = eventDateParts(next);
  return (
    <section className={`band-navy event-banner ${alone ? 'is-alone' : ''}`} aria-label="When and where">
      <div className="event-date" aria-hidden="true">
        <span className="event-banner-month">{month}</span>
        <span className="event-banner-day">{day}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="event-banner-when">{fullDates(next)}</p>
        <p className="mt-1 text-lg">{next.event.place}</p>
      </div>
      <Button look="lime" href={directions.href}>{directions.label}</Button>
    </section>
  );
}
