import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Button, TextLink } from '@/components/Button';
import EventBanner from '@/components/EventBanner';
import { Credit, Crumbs, Fact, Facts } from '@/components/Guide';
import Photo from '@/components/Photo';
import Title from '@/components/Title';
import { getNextDates } from '@/lib/calendar';
import { todayInMichigan } from '@/lib/dates';
import { eventPages } from '@/lib/eventPages';
import { callHref } from '@/lib/links';

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600; // an hour
export const dynamicParams = false;

export function generateStaticParams() {
  return eventPages.map(({ slug }) => ({ slug }));
}

async function findPage(params: Props['params']) {
  const { slug } = await params;
  const page = eventPages.find((p) => p.slug === slug);
  const next = getNextDates(slug, todayInMichigan());
  if (!page || !next) notFound();
  return { page, title: next.event.title };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page, title } = await findPage(params);
  return {
    title,
    description: `${page.when}. ${page.intro}`,
    alternates: { canonical: `/events/${page.slug}` },
  };
}

export default async function EventDetails({ params }: Props) {
  const { page, title } = await findPage(params);
  const { photo, more, quote } = page;

  return (
    <article className="container mx-auto max-w-6xl px-4 pt-10 pb-20 md:pt-14 md:pb-24">
      <Crumbs event />

      <header className="mt-8 md:mt-10">
        <p className="script-accent text-balance">{page.when}</p>
        <Title as="h1" look="event">{title}</Title>
      </header>

      {photo && (
        <div className="mt-8 md:mt-10">
          <Photo src={photo.src} alt={photo.alt} position={photo.position} shape={photo.low ? 'bannerLow' : 'banner'} first sizes="(max-width: 1152px) 100vw, 1120px" />
        </div>
      )}
      <EventBanner drawn={todayInMichigan()} slug={page.slug} alone={!photo} directions={{ href: page.directions, label: page.directionsLabel ?? 'Get directions' }} />

      <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-heading text-2xl leading-snug font-semibold text-pretty text-navy md:text-3xl">{page.intro}</p>
          <p className="mt-6 text-lg text-ash">{more.text}</p>
          {more.link && (
            <div className="mt-6 flex">
              <Button href={more.link.href}>{more.link.label}</Button>
            </div>
          )}
          {more.contacts && (
            <ul className="event-contacts">
              {more.contacts.map((c) => (
                <li key={c.email}>
                  <p>{c.name}</p>
                  <TextLink look="contact" href={callHref(c.phone)}>{c.phone}</TextLink>
                  <TextLink look="contact" href={`mailto:${c.email}`}>{c.email}</TextLink>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-7">
          <Facts>
            {page.details.map((d) => <Fact key={d.title} title={d.title} text={d.text} />)}
          </Facts>
        </div>
      </div>

      {quote && (
        <figure className="event-quote">
          <blockquote>&ldquo;{quote.text}&rdquo;</blockquote>
          <figcaption>{quote.by}</figcaption>
        </figure>
      )}

      {photo?.credit && (
        <div className="mt-14">
          <Credit>
            Photo by <TextLink look="underlined" href={photo.credit.href}>{photo.credit.name}</TextLink>
          </Credit>
        </div>
      )}
    </article>
  );
}
