import type { Metadata } from 'next';
import { TextLink } from '@/components/Button';
import CountyMap from '@/components/CountyMap';
import { ListPage } from '@/components/Guide';
import { CallLink, DirectionsLink, ListingRows } from '@/components/Listings';
import Title from '@/components/Title';
import { countyOffices, townships, townshipSpots } from '@/lib/government';

export const metadata: Metadata = {
  title: 'Government & Township Offices',
  description:
    'Phone numbers and addresses for the Oscoda County offices in Mio, Michigan, and for each township office, with directions.',
  alternates: { canonical: '/visitors-guide/government-offices' },
};

export default function GovernmentOffices() {
  return (
    <ListPage
      accent="Oscoda County"
      title="Government & Township Offices"
      long
      intro="Who to call at the county and at each township, and where to find them."
      photo={{
        src: '/photos/guide/courthouse.webp',
        alt: 'The Oscoda County Courthouse in Mio, a pale yellow building with white columns at the door and a small cupola on its roof',
      }}
      list={
        <>
          <section className="listing-group is-offices">
            <div>
              <Title as="h2" look="section">{countyOffices.name}</Title>
              <p className="mt-1 text-ash">{countyOffices.address}</p>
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
              <Title as="h2" look="section">Township Offices</Title>
              <div className="guide-photo mt-5 mb-4 sm:mb-0">
                <CountyMap
                  towns={townshipSpots}
                  label="Map of the townships in Oscoda County, with each office marked. Greenwood is in the northwest with Elmer beside it, Clinton is in the northeast with Comins below it, Big Creek is in the southwest and Mentor is in the southeast."
                />
              </div>
            </div>
            <ListingRows items={townships} />
          </section>

          {/* Last and on its own, so nobody taps it by accident */}
          <p className="mt-12 border-t-2 border-navy pt-7 text-xl font-bold text-navy">
            In an emergency, <TextLink look="row" href="tel:911">call 911</TextLink>.
          </p>
        </>
      }
    />
  );
}
