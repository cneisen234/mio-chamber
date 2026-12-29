import Link from 'next/link';
import type { ReactNode } from 'react';
import { callHref } from '@/lib/links';
import type { MapFile, MapStop } from '@/lib/maps';
import type { Office } from '@/lib/offices';
import { TextLink } from './Button';
import MapDrawing, { type MapDrawingProps } from './MapDrawing';
import { Amenities } from './MapIcons';
import MapViewer from './MapViewer';
import Photo, { type PhotoProps } from './Photo';
import Title from './Title';

const ROOMS = { page: 'pt-10 md:pt-14 pb-20 md:pb-24', top: 'pt-10 md:pt-14', part: 'pt-14 md:pt-20', last: 'pt-14 md:pt-20 pb-20 md:pb-24' };
const wrap = (room: keyof typeof ROOMS) => `container mx-auto max-w-6xl px-4 ${ROOMS[room]}`;

/** The way back. `event`: an event's own page, which is also under the calendar. */
export function Crumbs({ event = false }: { event?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="crumbs">
        <li><Link href="/visitors-guide">Visitors Guide</Link></li>
        {event && <li><Link href="/events">Calendar of Events</Link></li>}
      </ol>
    </nav>
  );
}

type HeadProps = {
  accent: string;
  title: string;
  /** For a title that needs a smaller size to fit */
  long?: boolean;
  intro: string;
  photo: Pick<PhotoProps, 'src' | 'alt' | 'position'>;
  /** What stands under the intro */
  children?: ReactNode;
};

/** The top of a guide page. `tall`: with a tall photo on the right, for more words beside it. */
function GuideHead({ accent, title, long = false, intro, photo, tall = false, children }: HeadProps & { tall?: boolean }) {
  return (
    <header className="mt-6 grid items-center gap-8 md:mt-8 lg:grid-cols-12 lg:gap-12">
      <div className={tall ? 'lg:col-span-7' : 'lg:col-span-5'}>
        <p className="script-accent">{accent}</p>
        <Title as="h1" look={long ? 'guideLong' : 'guide'}>{title}</Title>
        <p className="mt-5 text-lg leading-relaxed text-ash md:text-xl">{intro}</p>
        {children}
      </div>
      <div className={tall ? 'max-lg:order-first lg:col-span-5' : 'lg:col-span-7'}>
        <Photo {...photo} shape={tall ? 'tall' : 'wide'} first sizes={`(max-width: 1024px) 100vw, ${tall ? 460 : 650}px`} />
      </div>
    </header>
  );
}

/** A guide page that's a list. */
export function ListPage({ list, ...head }: HeadProps & { list: ReactNode }) {
  return (
    <div className={wrap('page')}>
      <Crumbs />
      <div className="mb-14 md:mb-20">
        <GuideHead {...head} />
      </div>
      {list}
    </div>
  );
}

/** The top of a guide page that goes on with a map. */
export function MapPageTop(head: HeadProps & { tall?: boolean }) {
  return (
    <div className={wrap('top')}>
      <Crumbs />
      <GuideHead {...head} />
    </div>
  );
}

/** One part of a map page, under its title. `last`: with the room before the footer. */
export function Part({ id, title, last = false, children }: { id: string; title: string; last?: boolean; children: ReactNode }) {
  return (
    <section className={wrap(last ? 'last' : 'part')} aria-labelledby={id}>
      <Title as="h2" look="section" id={id}>{title}</Title>
      {children}
    </section>
  );
}

const MAPS = { river: '', trail: 'trail-map', local: 'local-map' };

type MapPartProps = MapDrawingProps & {
  /** `trail`: a long trail leads the map. `local`: a few streets, with larger names. */
  look: keyof typeof MAPS;
  title: string;
  files?: MapFile[];
  /** What its lines and signs mean, each an `<li>` */
  children: ReactNode;
};

/** The page's map, and the key under it. */
export function MapPart({ look, title, files, children, ...drawing }: MapPartProps) {
  return (
    <section className="pt-14 md:pt-20" aria-labelledby="map">
      <div className="container mx-auto max-w-6xl px-4">
        <Title as="h2" look="section" id="map">Map</Title>
      </div>
      <div className={`map-wrap ${MAPS[look]}`}>
        <MapViewer title={title} size={drawing.drawing} stops={drawing.stops} files={files}>
          <MapDrawing {...drawing} />
        </MapViewer>
        <ul role="list" className="map-key">{children}</ul>
      </div>
    </section>
  );
}

/** A map's numbered stops, in words. */
export function StopList({ stops }: { stops: MapStop[] }) {
  return (
    <ol className="river-stops">
      {stops.map((s, i) => (
        <li key={s.name}>
          <span className="map-number" aria-hidden="true">{i + 1}</span>
          <div className="min-w-0 flex-1">
            <Title as="h3" look="stop">{s.name}</Title>
            {s.offers && <p className="text-ash">{s.offers}</p>}
            {s.has && <Amenities has={s.has} />}
            {s.directions && <DirectionsLink name={s.name} href={s.directions} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DirectionsLink({ name, href }: { name: string; href: string }) {
  return <TextLink look="strong" href={href} aria-label={`Get directions to ${name}`}>Get directions</TextLink>;
}

/** Facts with a line between them. */
export const Facts = ({ children }: { children: ReactNode }) => <div className="event-details">{children}</div>;

/** `children`: a link under the text. */
export function Fact({ as = 'h2', title, text, children }: { as?: 'h2' | 'h3'; title: string; text: ReactNode; children?: ReactNode }) {
  return (
    <section>
      <Title as={as} look="fact">{title}</Title>
      <div>
        <p className="text-lg leading-relaxed text-ash">{text}</p>
        {children}
      </div>
    </section>
  );
}

/** Who to ask about a trail, as the last of its facts. */
export function OfficeFact({ office }: { office: Office }) {
  return (
    <Fact
      title="Questions"
      text={
        <>
          <TextLink look="strong" href={office.page}>{office.name}</TextLink>
          <br />
          {office.address}
          <br />
          <TextLink look="call" href={callHref(office.phone)}>{office.phone}</TextLink>
        </>
      }
    />
  );
}

/** Whose photo it is, or where the facts came from. */
export const Credit = ({ children }: { children: ReactNode }) => <p className="text-sm text-stone">{children}</p>;
