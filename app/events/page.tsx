import Link from 'next/link';
import type { Metadata } from 'next';
import { getNextEvents, todayInMichigan } from '@/lib/calendar';
import EventCard from '@/components/EventCard';
import MonthCalendar from '@/components/MonthCalendar';

export const metadata: Metadata = {
  title: 'Upcoming Events | Oscoda County Chamber of Commerce',
  description:
    'Upcoming events in Mio, Fairview, Luzerne, Comins and across Oscoda County, Michigan, from the Chamber of Commerce for Oscoda County.',
  alternates: { canonical: '/events' },
};

// Re-render hourly so events drop off the list once their day has passed.
export const revalidate = 3600;

export default function Events() {
  const upcoming = getNextEvents();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(25%, -30%)' }}
        />
        <div className="container mx-auto px-4 py-16 md:py-20 relative text-center flex flex-col items-center">
          <span className="script-accent mb-1">Around the county</span>
          <h1 className="text-5xl md:text-7xl font-marker" style={{ color: 'var(--navy)' }}>Upcoming Events</h1>
          <div className="divider-spark mt-6" />
          <p className="mt-6 text-lg max-w-2xl" style={{ color: 'var(--ash)' }}>
            Parades, get-togethers, and good company across Oscoda County. Save the dates!
          </p>
        </div>
      </section>

      {/* Event list */}
      <section className="pb-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="grid gap-4 auto-rows-fr">
            {upcoming.map((e) => (
              <EventCard key={e.start + e.event.title} item={e} as="h2" />
            ))}
          </div>
        </div>
      </section>

      {/* Month calendar */}
      <section className="section-padding" style={{ backgroundColor: 'var(--paper)' }}>
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl text-center mb-8" style={{ color: 'var(--navy)' }}>Calendar of Events</h2>
          <MonthCalendar today={todayInMichigan()} />
        </div>
      </section>

      {/* CTA */}
      <section className="band-navy section-padding text-center" style={{ backgroundColor: 'var(--navy)' }}>
        <div className="container mx-auto max-w-2xl flex flex-col items-center">
          <p className="font-marker text-4xl mb-2" style={{ color: 'var(--green)' }}>Want to help?</p>
          <h2 className="text-3xl md:text-4xl mb-6" style={{ color: 'var(--bone)' }}>
            Our events run on volunteers
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/volunteer" className="btn-green text-base">Volunteer with us</Link>
            <Link href="/membership" className="btn-outline btn-outline-cream text-base">Sponsor as a member</Link>
          </div>
        </div>
      </section>
    </>
  );
}
