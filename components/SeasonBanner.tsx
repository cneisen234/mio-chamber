'use client';

import { eventsThisMonth } from '@/lib/calendar';
import { season } from '@/lib/season';
import { Button } from './Button';
import EventCard from './EventCard';
import MotionButton from './MotionButton';
import { Wide } from './Page';
import SeasonScene from './SeasonScene';
import Title from './Title';
import { useToday } from './use-today';

/** The top of Home: the month it is in Mio, and what's on. */
export default function SeasonBanner({ drawn }: { drawn: string }) {
  const today = useToday(drawn);
  const month = Number(today.slice(5, 7));
  const { name, toDo, night } = season(month);
  const events = eventsThisMonth(today);

  return (
    <section className={`season-banner ${night ? 'is-night' : ''}`}>
      <div className="season-top container mx-auto max-w-6xl px-4">
        <div>
          <p className="script-accent">The Chamber of Commerce for Mio, Michigan</p>
          <Title as="h1" look="season" color="inherit">Welcome to Oscoda County</Title>
        </div>
      </div>
      <div className="relative">
        <SeasonScene month={month} />
        <MotionButton />
      </div>
      <div className="season-under">
        <svg className="season-wave" viewBox="0 0 1200 16" preserveAspectRatio="none" aria-hidden="true">
          <path className="is-shallow" d="M0 0H1200V6C1050 14 930 3 760 7S470 15 300 8 90 3 0 9Z" />
          <path className="is-water" d="M0 0H1200V1C1040 8 930 -1 760 2S470 9 300 3 90 -1 0 4Z" />
        </svg>
        <Wide>
          <div className="season-month">
            <div>
              <Title as="h2" look="month">{name}</Title>
              <p className="text-lg text-balance text-ash">{toDo}</p>
            </div>
            {events.length > 0 && (
              <ul role="list" className={`grid content-start gap-3 ${events.length > 1 ? 'lg:grid-cols-2' : ''}`}>
                {events.map((e) => <li key={e.start + e.event.title}><EventCard item={e} /></li>)}
              </ul>
            )}
          </div>
          <div className="season-go">
            <Button href="/visitors-guide">See the Visitors Guide</Button>
            <Button look="outline" href="/events">See Upcoming Events</Button>
          </div>
        </Wide>
      </div>
    </section>
  );
}
