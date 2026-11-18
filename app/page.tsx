import Link from 'next/link';
import Image from 'next/image';
import { chamber, getUpcomingEvents, pillars, memberDirectory, communityPhotos } from '@/lib/chamber';
import EventCard from '@/components/EventCard';

const members = memberDirectory.flatMap((g) => g.members);

// Re-render hourly so past events drop off the "Coming up" list.
export const revalidate = 3600;


export default function Home() {
  const featured = getUpcomingEvents().slice(0, 3);

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--sky) 0%, transparent 70%)', transform: 'translate(25%, -30%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-[460px] h-[460px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(-25%, 30%)' }}
        />
        <div className="dot-texture absolute inset-0 opacity-[0.03] pointer-events-none" />

        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7">
              <p className="script-accent fade-in-up">Welcome to Oscoda County</p>
              <h1 className="mt-2 text-4xl md:text-6xl fade-in-up stagger-1" style={{ color: 'var(--navy)' }}>
                The Chamber of Commerce for{' '}
                <span style={{ color: 'var(--green-deep)' }}>Mio, Michigan</span>.
              </h1>
              <p className="mt-6 text-lg md:text-xl max-w-xl fade-in-up stagger-2" style={{ color: 'var(--ash)' }}>
                {chamber.blurb}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 fade-in-up stagger-3">
                <Link href="/explore" className="btn-primary text-base">Explore the County</Link>
                <Link href="/events" className="btn-outline text-base">See Upcoming Events</Link>
              </div>
              <p className="mt-8 font-marker text-4xl fade-in-up stagger-4" style={{ color: 'var(--green-deep)' }}>
                {chamber.tagline}
              </p>
            </div>

            <div className="md:col-span-5 flex justify-center fade-in-up stagger-2">
              <div className="relative">
                <div
                  className="absolute -inset-4 rounded-full opacity-30 blur-2xl"
                  style={{ background: 'radial-gradient(circle, var(--sky) 0%, transparent 70%)' }}
                />
                <Image
                  src="/photos/logo.webp"
                  alt="Chamber of Commerce for Oscoda County seal"
                  width={448}
                  height={448}
                  className="relative w-64 md:w-80 h-auto rounded-full shadow-xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Two audiences ---- */}
      <section className="section-padding" style={{ backgroundColor: 'var(--paper)' }}>
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12 flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>
              Who we&apos;re here for
            </h2>
            <div className="divider-spark divider-spark-on-paper mt-5" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Visitors */}
            <div className="card p-8 flex flex-col">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5" style={{ backgroundColor: 'var(--sky-soft)' }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--sky-deep)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-5.4-7-11a7 7 0 0114 0c0 5.6-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>
              <h3 className="text-2xl mb-3" style={{ color: 'var(--navy)' }}>Just visiting?</h3>
              <p className="leading-relaxed mb-6" style={{ color: 'var(--ash)' }}>
                We&apos;ll point you to the best places to paddle, ride, eat, and explore.
              </p>
              <Link href="/explore" className="btn-primary mt-auto self-start text-sm">Plan your trip</Link>
            </div>

            {/* Businesses */}
            <div className="card p-8 flex flex-col">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-5" style={{ backgroundColor: 'var(--green-soft)' }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--green-deep)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l1-4h16l1 4M4 9v10a1 1 0 001 1h14a1 1 0 001-1V9M4 9h16" />
                  <path d="M9 20v-6h6v6" />
                </svg>
              </div>
              <h3 className="text-2xl mb-3" style={{ color: 'var(--navy)' }}>Own a business?</h3>
              <p className="leading-relaxed mb-6" style={{ color: 'var(--ash)' }}>
                We celebrate your grand openings, send visitors your way, and bring the
                whole county&apos;s business community together.
              </p>
              <Link href="/membership" className="btn-green mt-auto self-start text-sm">Join the Chamber</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Featured events ---- */}
      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow mb-2 block">Mark your calendar</span>
              <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>Coming up</h2>
            </div>
            <Link href="/events" className="btn-outline text-sm self-start sm:self-auto">All events</Link>
          </div>

          {featured.length > 0 ? (
            <div className="grid gap-4">
              {featured.map((e) => (
                <EventCard key={e.date + e.title} event={e} />
              ))}
            </div>
          ) : (
            <p className="text-lg" style={{ color: 'var(--ash)' }}>
              New events are on the way. Check back soon.
            </p>
          )}
        </div>
      </section>

      {/* ---- Outdoor pillars ---- */}
      <section className="section-padding" style={{ backgroundColor: 'var(--paper)' }}>
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="eyebrow mb-3">Right out our back door</span>
            <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>
              It&apos;s all in the seal
            </h2>
            <div className="divider-spark divider-spark-on-paper mt-5" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p) => (
              <div key={p.id} className="card p-6">
                <div className="w-11 h-11 rounded-full mb-4" style={{ backgroundColor: p.accentVar }} />
                <h3 className="text-xl mb-2" style={{ color: 'var(--navy)' }}>{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ash)' }}>{p.blurb}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/explore" className="btn-primary text-sm">See everything to do</Link>
          </div>
        </div>
      </section>

      {/* ---- Community photos ---- */}
      <section className="section-padding">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10 flex flex-col items-center">
            <span className="eyebrow mb-3">This is us</span>
            <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>Small time. Big impact.</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {communityPhotos.map((img) => (
              <div key={img.src} className="relative aspect-square rounded-2xl overflow-hidden shadow-md">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Proud members ---- */}
      <section className="section-padding" style={{ backgroundColor: 'var(--paper)' }}>
        <div className="container mx-auto max-w-5xl text-center">
          <span className="eyebrow mb-3 block">Proud to represent</span>
          <h2 className="text-3xl md:text-4xl mb-8" style={{ color: 'var(--navy)' }}>
            Our members &amp; supporters
          </h2>
          <div className="flex flex-wrap justify-center gap-2.5">
            {members.map((m) => {
              const pillClass = 'px-4 py-2 rounded-full text-sm font-semibold';
              const pillStyle = { backgroundColor: 'var(--cream)', color: 'var(--navy)', border: '1.5px solid var(--border)' };
              return m.url ? (
                <a
                  key={m.name}
                  href={m.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${pillClass} hover:underline`}
                  style={pillStyle}
                >
                  {m.name}
                </a>
              ) : (
                <span key={m.name} className={pillClass} style={pillStyle}>
                  {m.name}
                </span>
              );
            })}
          </div>
          <div className="mt-9">
            <Link href="/membership" className="btn-primary text-sm">See all members &amp; join</Link>
          </div>
        </div>
      </section>

      {/* ---- Volunteer banner ---- */}
      <section className="relative overflow-hidden" style={{ backgroundColor: 'var(--navy)' }}>
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
        />
        <div className="container mx-auto px-4 py-16 md:py-20 relative">
          <div className="max-w-3xl">
            <p className="font-marker text-4xl mb-2" style={{ color: 'var(--green)' }}>We need you!</p>
            <h2 className="text-3xl md:text-5xl mb-5" style={{ color: 'var(--bone)' }}>
              A few hours can make a big difference
            </h2>
            <p className="text-lg mb-8" style={{ color: 'var(--bone)', opacity: 0.85 }}>
              Answer phones, greet visitors, help with events, or lend a hand around the
              office — on a schedule that works for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/volunteer" className="btn-green text-base">Become a volunteer</Link>
              <Link href="/contact" className="btn-outline btn-outline-cream text-base">Get in touch</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
