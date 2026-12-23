'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import EventCard from '@/components/EventCard';
import { type DatedEvent, getMonthEvents, getUndatedEvents, monthName, monthWeeks } from '@/lib/calendar';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** The month calendar: pick a month, see its days and its events. Starts on this
    month and runs a year ahead.

    Two drawings of the days: names in the days on a wide screen, marked days on a
    phone. Both are hidden from screen readers and skipped by the Tab key, because
    the list underneath has every event with its dates, details and links. */
export default function MonthCalendar({ today }: { today: string }) {
  const [thisYear, thisMonth] = today.split('-').map(Number);
  const months = Array.from({ length: 12 }, (_, i) => {
    const index = thisMonth - 1 + i;
    return { year: thisYear + Math.floor(index / 12), month: (index % 12) + 1 };
  });

  const [picked, setPicked] = useState(0);
  const back = useRef<HTMLButtonElement>(null);
  const forward = useRef<HTMLButtonElement>(null);

  const { year, month } = months[picked];
  const name = monthName(year, month);
  const weeks = monthWeeks(year, month);
  const events = getMonthEvents(year, month);
  const undated = getUndatedEvents(month);
  const count = events.length + undated.length;

  function step(by: 1 | -1) {
    const next = picked + by;
    setPicked(next);
    // A button disappears at either end, so hand the keyboard to the other one
    if (next === 0) forward.current?.focus();
    if (next === months.length - 1) back.current?.focus();
  }

  return (
    <div>
      <div className="flex items-center justify-center gap-3 sm:gap-5 mb-8">
        <StepButton ref={back} label="Previous month" hidden={picked === 0} onClick={() => step(-1)} path="M15 5l-7 7 7 7" />
        <label htmlFor="month" className="sr-only">Month</label>
        <select id="month" className="month-pick" value={picked} onChange={(e) => setPicked(Number(e.target.value))}>
          {months.map((m, i) => (
            <option key={i} value={i}>{monthName(m.year, m.month)}</option>
          ))}
        </select>
        <StepButton ref={forward} label="Next month" hidden={picked === months.length - 1} onClick={() => step(1)} path="M9 5l7 7-7 7" />
      </div>
      <p className="sr-only" aria-live="polite">{`${name}, ${count} ${count === 1 ? 'event' : 'events'}`}</p>

      <div aria-hidden="true">
        {/* Phones and tablets: days with events are marked */}
        <div className="lg:hidden max-w-md mx-auto mb-10">
          <div className="grid grid-cols-7 text-center">
            {WEEKDAYS.map((d) => <span key={d} className="cal-weekday">{d.slice(0, 1)}</span>)}
            {weeks.flat().map((date, i) => {
              if (!date) return <span key={i} />;
              const on = events.filter((e) => e.start <= date && e.end >= date);
              const kind = on.some((e) => e.event.slug) ? 'has-page' : on.length > 0 ? 'has-event' : '';
              return (
                <span key={i} className="py-1 flex justify-center">
                  <span className={`cal-dot ${kind} ${date === today ? 'is-today' : ''}`}>{Number(date.slice(8))}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Wide screens: event names in the days */}
        <div className="hidden lg:block cal-sheet mb-12">
          <div className="grid grid-cols-7">
            {WEEKDAYS.map((d) => <span key={d} className="cal-weekday text-center">{d}</span>)}
          </div>
          {weeks.map((week, i) => <Week key={i} week={week} events={events} today={today} />)}
        </div>
      </div>

      {count > 0 ? (
        <ul role="list" className="event-list max-w-3xl mx-auto">
          {events.map((e) => <li key={e.start + e.event.title}><EventCard item={e} row /></li>)}
          {undated.map((event) => <li key={event.title}><EventCard item={{ event, year, month }} row /></li>)}
        </ul>
      ) : (
        <p className="text-center text-lg" style={{ color: 'var(--ash)' }}>Nothing on the calendar for {name} yet.</p>
      )}
    </div>
  );
}

function StepButton({ ref, label, hidden, onClick, path }: {
  ref: React.Ref<HTMLButtonElement>;
  label: string;
  hidden: boolean;
  onClick: () => void;
  path: string;
}) {
  return (
    <button ref={ref} type="button" aria-label={label} onClick={onClick} className={`month-step ${hidden ? 'invisible' : ''}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );
}

/** One week of the wide calendar. An event that runs several days is one bar across them. */
function Week({ week, events, today }: { week: (string | null)[]; events: DatedEvent[]; today: string }) {
  const days = week.filter((d) => d !== null);
  const bars = events
    .filter((e) => e.start <= days[days.length - 1] && e.end >= days[0])
    .map((e) => {
      const inWeek = days.filter((d) => d >= e.start && d <= e.end);
      return { event: e.event, from: week.indexOf(inWeek[0]), length: inWeek.length };
    })
    .sort((a, b) => a.from - b.from || b.length - a.length);

  // Give each bar the first row where its days are still free
  const rows: boolean[][] = [];
  const placed = bars.map((bar) => {
    const covers = (row: boolean[]) => row.slice(bar.from, bar.from + bar.length).some(Boolean);
    let row = rows.findIndex((r) => !covers(r));
    if (row === -1) row = rows.push(Array(7).fill(false)) - 1;
    rows[row].fill(true, bar.from, bar.from + bar.length);
    return { ...bar, row };
  });

  return (
    // Day numbers have the first row to themselves, so events always start below them.
    // The last row takes up any spare height, which keeps the events together at the top.
    <div className="cal-week" style={{ gridTemplateRows: `repeat(${rows.length + 1}, auto) 1fr` }}>
      {week.map((date, i) => (
        <div key={i} className={`cal-day ${date ? '' : 'is-blank'}`} style={{ gridColumn: i + 1 }} />
      ))}
      {week.map((date, i) => date && (
        <span key={date} className={`cal-number ${date === today ? 'is-today' : ''}`} style={{ gridColumn: i + 1, gridRow: 1 }}>
          {Number(date.slice(8))}
        </span>
      ))}
      {placed.map(({ event, from, length, row }) => {
        const place = { gridColumn: `${from + 1} / span ${length}`, gridRow: row + 2 };
        return event.slug ? (
          <Link key={event.title} href={`/events/${event.slug}`} tabIndex={-1} className="cal-bar" style={place}>
            {event.title}
            <span className="cal-more">See details</span>
          </Link>
        ) : (
          <div key={event.title} className="cal-bar" style={place}>{event.title}</div>
        );
      })}
    </div>
  );
}
