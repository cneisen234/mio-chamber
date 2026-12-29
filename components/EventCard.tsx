import Link from 'next/link';
import { type CalendarEvent, type DatedEvent, eventDateParts, monthName, spokenDates } from '@/lib/calendar';
import { callHref } from '@/lib/links';
import { TextLink } from './Button';
import Title from './Title';

type Props = {
  /** An event on its dates, or one with only a month until its day is announced */
  item: DatedEvent | { event: CalendarEvent; year: number; month: number };
  /** Heading level for the title: h2 on the events page, h3 inside a section */
  as?: 'h2' | 'h3';
  /** A row in the calendar's list instead of a pill, with the note and who to contact */
  row?: boolean;
};

/** An event, as a pill or a list row. Events with their own page are navy links with a
    "See details" button; the rest are plain and do nothing. */
export default function EventCard({ item, as = 'h3', row = false }: Props) {
  const { event } = item;
  const dated = 'start' in item;
  const { month, day } = dated
    ? eventDateParts(item)
    : { month: '', day: monthName(item.year, item.month).slice(0, 3).toUpperCase() };
  const line = [dated ? null : 'Date to be announced', event.place, event.time]
    .filter(Boolean)
    .join(' · ')
    .replace(/ (AM|PM)/g, '\u00a0$1'); // keeps "6:30 PM" on one line
  const contact = !event.slug && event.contact;

  const inside = (
    <>
      <div className="event-date">
        <span className="sr-only">{dated ? spokenDates(item) : monthName(item.year, item.month)}</span>
        {month && <span aria-hidden="true" className="font-heading text-xs font-bold tracking-wider text-green-ink">{month}</span>}
        <span aria-hidden="true" className="font-heading text-2xl font-extrabold whitespace-nowrap text-navy">{day}</span>
      </div>
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-2.5 pr-4 py-1">
        <div className="flex-1">
          <Title as={as} look="stop" color="inherit">{event.title}</Title>
          {line && <p className="event-line">{line}</p>}
          {row && event.note && <p className="event-line">{event.note}</p>}
          {row && contact && (
            <p className="event-line">
              Info: {contact.name && `${contact.name}, `}
              {contact.phone && <TextLink look="strong" href={callHref(contact.phone)}>{contact.phone}</TextLink>}
              {contact.website && <TextLink look="strong" href={`https://${contact.website}`}>{contact.website}</TextLink>}
            </p>
          )}
        </div>
        {event.slug && <span className="event-more">See details</span>}
      </div>
    </>
  );

  const shape = row ? 'event-row' : 'event-pill';
  return event.slug ? (
    <Link href={`/events/${event.slug}`} className={`${shape} event-link`}>{inside}</Link>
  ) : (
    <div className={shape}>{inside}</div>
  );
}
