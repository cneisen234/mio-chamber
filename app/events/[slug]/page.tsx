import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { eventDateParts, fullDates, getUpcomingEvents } from '@/lib/calendar';
import { eventPages } from '@/lib/eventPages';

type Props = { params: Promise<{ slug: string }> };

// Re-render hourly so the date moves to next year once the event has passed.
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return eventPages.map(({ slug }) => ({ slug }));
}

async function findPage(params: Props['params']) {
  const { slug } = await params;
  const page = eventPages.find((p) => p.slug === slug);
  const dated = getUpcomingEvents().find((e) => e.event.slug === slug);
  if (!page || !dated) notFound();
  return { page, dated, event: dated.event };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page, event } = await findPage(params);
  return {
    title: `${event.title} | Oscoda County Chamber of Commerce`,
    description: `${page.when}. ${page.intro}`,
    alternates: { canonical: `/events/${page.slug}` },
  };
}

export default async function EventDetails({ params }: Props) {
  const { page, dated, event } = await findPage(params);
  const { month, day } = eventDateParts(dated);

  return (
    <article className="container mx-auto max-w-6xl px-4 pt-10 md:pt-14 pb-20 md:pb-24">
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">
          <li><Link href="/visitors-guide">Visitors Guide</Link></li>
          <li><Link href="/events">Calendar of Events</Link></li>
        </ol>
      </nav>

      <header className="mt-8 md:mt-10">
        <p className="script-accent text-balance">{page.when}</p>
        <h1 className="mt-2 text-4xl md:text-6xl text-balance" style={{ color: 'var(--navy)' }}>
          {event.title}
        </h1>
      </header>

      {page.photo && (
        <div className={`guide-photo mt-8 md:mt-10 sm:aspect-[21/9] ${page.photo.low ? 'is-low aspect-square' : 'aspect-[4/3]'}`}>
          <Image
            src={page.photo.src}
            alt={page.photo.alt}
            fill
            loading="eager"
            className="object-cover"
            style={{ objectPosition: page.photo.position }}
            sizes="(max-width: 1152px) 100vw, 1120px"
          />
        </div>
      )}

      {/* The calendar's navy pill, grown up */}
      <section className={`event-banner band-navy ${page.photo ? '' : 'is-alone'}`} aria-label="When and where">
        <div className="event-date" aria-hidden="true">
          <span className="event-banner-month">{month}</span>
          <span className="event-banner-day">{day}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="event-banner-when">{fullDates(dated)}</p>
          <p className="mt-1 text-lg">{event.place}</p>
        </div>
        <a href={page.directions} target="_blank" rel="noopener noreferrer" className="btn-lime">
          {page.directionsLabel ?? 'Get directions'}
        </a>
      </section>

      <div className="mt-14 md:mt-20 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-2xl md:text-3xl leading-snug font-semibold text-pretty" style={{ color: 'var(--navy)', fontFamily: 'var(--font-outfit)' }}>
            {page.intro}
          </p>
          <p className="mt-6 text-lg" style={{ color: 'var(--ash)' }}>{page.more.text}</p>
          {page.more.link && (
            <a href={page.more.link.href} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
              {page.more.link.label}
            </a>
          )}
          {page.more.contacts && (
            <ul className="event-contacts">
              {page.more.contacts.map((c) => (
                <li key={c.email}>
                  <p>{c.name}</p>
                  <a href={`tel:+1${c.phone.replace(/\D/g, '')}`}>{c.phone}</a>
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-7 event-details">
          {page.details.map((d) => (
            <section key={d.title}>
              <h2 className="text-xl md:text-2xl">{d.title}</h2>
              <p className="text-lg leading-relaxed" style={{ color: 'var(--ash)' }}>{d.text}</p>
            </section>
          ))}
        </div>
      </div>

      {page.quote && (
        <figure className="event-quote">
          <blockquote>&ldquo;{page.quote.text}&rdquo;</blockquote>
          <figcaption>{page.quote.by}</figcaption>
        </figure>
      )}

      {page.photo?.credit && (
        <p className="mt-14 text-sm" style={{ color: 'var(--stone)' }}>
          Photo by{' '}
          <a href={page.photo.credit.href} target="_blank" rel="noopener noreferrer" className="underline">{page.photo.credit.name}</a>
        </p>
      )}
    </article>
  );
}
