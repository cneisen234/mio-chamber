import Link from 'next/link';
import { type CalendarEvent, type DatedEvent, eventDateParts, monthName, spokenDates } from '@/lib/calendar';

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
export default function EventCard({ item, as: Heading = 'h3', row = false }: Props) {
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
        {month && <span aria-hidden="true" className="text-xs font-bold tracking-wider" style={{ color: 'var(--green-ink)', fontFamily: 'var(--font-outfit)' }}>{month}</span>}
        <span aria-hidden="true" className="text-2xl font-extrabold whitespace-nowrap" style={{ color: 'var(--navy)', fontFamily: 'var(--font-outfit)' }}>{day}</span>
      </div>
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-2.5 pr-4 py-1">
        <div className="flex-1">
          <Heading className="text-lg md:text-xl leading-tight" style={{ color: 'inherit' }}>{event.title}</Heading>
          {line && <p className="event-line text-sm mt-0.5">{line}</p>}
          {row && event.note && <p className="event-line text-sm mt-0.5">{event.note}</p>}
          {row && contact && (
            <p className="event-line text-sm mt-0.5">
              Info: {contact.name && `${contact.name}, `}
              {contact.phone && <a href={`tel:+1${contact.phone.replace(/\D/g, '')}`} className="event-contact">{contact.phone}</a>}
              {contact.website && (
                <a href={`https://${contact.website}`} target="_blank" rel="noopener noreferrer" className="event-contact">{contact.website}</a>
              )}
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
