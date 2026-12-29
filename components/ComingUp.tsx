'use client';

import { getNextEvents } from '@/lib/calendar';
import EventCard from './EventCard';
import { useToday } from './use-today';

/** The next few events. The day is checked in the browser, so one that's over never shows on a page made before it. */
export default function ComingUp({ drawn, as }: { drawn: string; as: 'h2' | 'h3' }) {
  return (
    <div className="grid auto-rows-fr gap-4">
      {getNextEvents(useToday(drawn)).map((e) => (
        <EventCard key={e.start + e.event.title} item={e} as={as} />
      ))}
    </div>
  );
}
