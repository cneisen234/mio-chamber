import Link from 'next/link';
import type { Metadata } from 'next';
import { chamber, events2026 } from '@/lib/chamber';

export const metadata: Metadata = {
  title: '2026 Events — Oscoda County Chamber of Commerce',
  description:
    'The Chamber of Commerce for Oscoda County presents the 2026 events calendar — parades, fireworks over Mio Pond, trivia night, the annual wine tasting, and more in Mio, Michigan.',
};

export default function Events() {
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
          <h1 className="text-5xl md:text-7xl font-marker" style={{ color: 'var(--navy)' }}>2026 Events</h1>
          <div className="divider-spark mt-6" />
          <p className="mt-6 text-lg max-w-2xl" style={{ color: 'var(--ash)' }}>
            A year of parades, fireworks, and get-togethers across Oscoda County. Save the
            dates — and follow our Facebook page for the latest details as each one gets close.
          </p>
        </div>
      </section>

      {/* Event list */}
      <section className="pb-4 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="grid gap-4">
            {events2026.map((e) => (
              <div key={e.title} className="event-pill">
                <div className="event-date">
                  <span className="text-xs font-bold tracking-wider" style={{ color: 'var(--green-deep)', fontFamily: 'var(--font-outfit)' }}>{e.month}</span>
                  <span className="text-2xl font-extrabold" style={{ color: 'var(--navy)', fontFamily: 'var(--font-outfit)' }}>{e.day}</span>
                </div>
                <div className="flex-1 flex flex-col justify-center pr-4 py-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg md:text-xl leading-tight" style={{ color: 'var(--navy)' }}>{e.title}</h2>
                    <span className="badge-sky badge">{e.season}</span>
                  </div>
                  <p className="text-sm mt-0.5" style={{ color: 'var(--ash)' }}>
                    {e.location}{e.note ? ` · ${e.note}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facebook note */}
      <section className="section-padding">
        <div className="container mx-auto max-w-2xl text-center flex flex-col items-center">
          <div className="card p-8 w-full">
            <h2 className="text-2xl md:text-3xl mb-3" style={{ color: 'var(--navy)' }}>
              Dates &amp; times can change
            </h2>
            <p className="text-lg mb-6" style={{ color: 'var(--ash)' }}>
              We post the most up-to-date event details on Facebook first. Give us a follow so
              you never miss a parade, a fireworks show, or a chance to win a raffle basket.
            </p>
            <a
              href={chamber.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
              </svg>
              Follow {chamber.facebookLabel}
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center" style={{ backgroundColor: 'var(--navy)' }}>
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
