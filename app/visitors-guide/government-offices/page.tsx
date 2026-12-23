import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import CountyMap from '@/components/CountyMap';
import { CallLink, DirectionsLink, ListingRows } from '@/components/Listings';
import { countyOffices, townships, townshipSpots } from '@/lib/government';

export const metadata: Metadata = {
  title: 'Government & Township Offices | Oscoda County Chamber of Commerce',
  description:
    'Phone numbers and addresses for the Oscoda County offices in Mio, Michigan, and for each township office, with directions.',
  alternates: { canonical: '/visitors-guide/government-offices' },
};

export default function GovernmentOffices() {
  return (
    <div className="container mx-auto max-w-6xl px-4 pt-10 md:pt-14 pb-20 md:pb-24">
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">
          <li><Link href="/visitors-guide">Visitors Guide</Link></li>
        </ol>
      </nav>

      <header className="mt-6 md:mt-8 mb-14 md:mb-20 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="script-accent">Oscoda County</p>
          <h1 className="mt-2 text-4xl sm:text-5xl md:text-6xl text-balance" style={{ color: 'var(--navy)' }}>Government &amp; Township Offices</h1>
          <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
            Who to call at the county and at each township, and where to find them.
          </p>
        </div>
        <div className="lg:col-span-7 guide-photo aspect-[16/10]">
          <Image
            src="/photos/guide/courthouse.webp"
            alt="The Oscoda County Courthouse in Mio, a pale yellow building with white columns at the door and a small cupola on its roof"
            fill
            loading="eager"
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 650px"
          />
        </div>
      </header>

      <section className="listing-group is-offices">
        <div>
          <h2 className="text-3xl md:text-4xl">{countyOffices.name}</h2>
          <p className="mt-1" style={{ color: 'var(--ash)' }}>{countyOffices.address}</p>
          <DirectionsLink name={`the ${countyOffices.name}`} destination={`${countyOffices.name}, ${countyOffices.address}`} />
        </div>
        <ul role="list" className="phone-list">
          {countyOffices.departments.map(({ name, phone }) => (
            <li key={name}>
              <span>{name}</span>
              <CallLink name={name} phone={phone} />
            </li>
          ))}
        </ul>
      </section>

      <section className="listing-group is-offices has-map">
        <div>
          <h2 className="text-3xl md:text-4xl">Township Offices</h2>
          <div className="guide-photo mt-5 mb-4 sm:mb-0">
            <CountyMap
              towns={townshipSpots}
              label="Map of the townships in Oscoda County, with each office marked. Greenwood is in the northwest with Elmer beside it, Clinton is in the northeast with Comins below it, Big Creek is in the southwest and Mentor is in the southeast."
            />
          </div>
        </div>
        <ListingRows items={townships} />
      </section>

      {/* Last and on its own, so nobody taps it by accident (Chris, 2026-12-22) */}
      <p className="mt-12 pt-7 border-t-2 text-xl font-bold" style={{ color: 'var(--navy)', borderColor: 'var(--navy)' }}>
        In an emergency, <a href="tel:911" className="listing-link">call 911</a>.
      </p>
    </div>
  );
}
