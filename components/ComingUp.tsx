'use client';

import { eventsAfterThisMonth, getNextEvents } from '@/lib/calendar';
import EventCard from './EventCard';
import { useToday } from './use-today';

/** The next few events. The day is checked in the browser, so one that's over never shows on a page made before it.
    `home`: under the month at the top, so it starts after that month's events. */
export default function ComingUp({ drawn, as, home = false }: { drawn: string; as: 'h2' | 'h3'; home?: boolean }) {
  const today = useToday(drawn);
  return (
    <div className="grid auto-rows-fr gap-4">
      {(home ? eventsAfterThisMonth(today) : getNextEvents(today)).map((e) => (
        <EventCard key={e.start + e.event.title} item={e} as={as} />
      ))}
    </div>
  );
}
