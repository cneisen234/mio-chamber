import { type ChamberEvent, eventDateParts } from '@/lib/chamber';

type Props = {
  event: ChamberEvent;
  /** Heading level for the title: h2 on the events page, h3 inside a section */
  as?: 'h2' | 'h3';
};

export default function EventCard({ event, as: Heading = 'h3' }: Props) {
  const { month, day } = eventDateParts(event.date);

  return (
    <div className="event-pill">
      <div className="event-date">
        <span className="text-xs font-bold tracking-wider" style={{ color: 'var(--green-deep)', fontFamily: 'var(--font-outfit)' }}>{month}</span>
        <span className="text-2xl font-extrabold" style={{ color: 'var(--navy)', fontFamily: 'var(--font-outfit)' }}>{day}</span>
      </div>
      <div className="flex-1 flex flex-col justify-center pr-4 py-1">
        <Heading className="text-lg md:text-xl leading-tight" style={{ color: 'var(--navy)' }}>{event.title}</Heading>
        <p className="text-sm mt-0.5" style={{ color: 'var(--ash)' }}>
          {event.location}{event.note ? ` · ${event.note}` : ''}
        </p>
      </div>
    </div>
  );
}
