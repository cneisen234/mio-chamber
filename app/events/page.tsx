import Link from 'next/link';
import type { Metadata } from 'next';
import { getUpcomingEvents } from '@/lib/chamber';
import EventCard from '@/components/EventCard';

export const metadata: Metadata = {
  title: 'Upcoming Events | Oscoda County Chamber of Commerce',
  description:
    'Upcoming events from the Chamber of Commerce for Oscoda County in Mio, Michigan, including the Oscoda County Light Parade and Puzzle Palooza.',
  alternates: { canonical: '/events' },
};

// Re-render hourly so events drop off the list once their day has passed.
export const revalidate = 3600;

export default function Events() {
  const upcoming = getUpcomingEvents();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(25%, -30%)' }}
        />
        <div className="container mx-auto px-4 py-16 md:py-20 relative text-center flex flex-col items-center">
          <span className="script-accent mb-1">The Chamber presents</span>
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
          {upcoming.length > 0 ? (
            <div className="grid gap-4">
              {upcoming.map((e) => (
                <EventCard key={e.date + e.title} event={e} as="h2" />
              ))}
            </div>
          ) : (
            <p className="text-center text-lg" style={{ color: 'var(--ash)' }}>
              New events are on the way. Check back soon.
            </p>
          )}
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
