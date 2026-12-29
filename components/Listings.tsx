import { callHref, directionsHref } from '@/lib/links';
import { TextLink } from './Button';
import Title from './Title';

/** The Visitors Guide's lists: rows grouped under a heading, each with a number to call and directions. */
export type Listing = {
  name: string;
  address?: string;
  phone?: string;
  secondPhone?: string;
  website?: string;
  email?: string;
  /** What's there */
  note?: string;
  /** What to ask Google Maps for, when the name and address aren't enough */
  destination?: string;
};
export type ListingGroup = { heading: string; id?: string; detail?: string; items: Listing[] };

export function CallLink({ name, phone }: { name: string; phone: string }) {
  return (
    <TextLink look="row" href={callHref(phone)} aria-label={`Call ${name}, ${phone}`}>{phone}</TextLink>
  );
}

export function DirectionsLink({ name, destination }: { name: string; destination: string }) {
  return (
    <TextLink look="row" href={directionsHref(destination)} aria-label={`Get directions to ${name}`}>Get directions</TextLink>
  );
}

export function ListingRows({ items }: { items: Listing[] }) {
  return (
    <ul role="list">
      {items.map((item) => (
        <li key={item.name} className="listing">
          <div className="listing-place">
            <Title as="h3" look="row">{item.name}</Title>
            {item.address && <p className="text-ash">{item.address}</p>}
            {item.note && <p>{item.note}</p>}
            {/* The address itself, because a bare "Email" does nothing for people with no mail program */}
            {item.email && (
              <TextLink look="row" href={`mailto:${item.email}`} aria-label={`Email ${item.name}, ${item.email}`}>
                {/* On the narrowest phones a long address breaks after the @ */}
                <span className="max-sm:whitespace-normal">{item.email.split('@')[0]}@<wbr />{item.email.split('@')[1]}</span>
              </TextLink>
            )}
          </div>
          {item.phone && (
            <div className="listing-links">
              <CallLink name={item.name} phone={item.phone} />
              {item.secondPhone && <CallLink name={item.name} phone={item.secondPhone} />}
            </div>
          )}
          <div className="listing-links is-last">
            <DirectionsLink name={item.name} destination={item.destination ?? `${item.name}, ${item.address}, MI`} />
            {item.website && (
              <TextLink look="row" href={item.website} aria-label={`Website for ${item.name}`}>Website</TextLink>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Links in a page's header that jump to each group, for lists that are long on a phone */
export function GroupLinks({ groups }: { groups: (ListingGroup & { id: string })[] }) {
  return (
    <nav aria-label="On this page" className="mt-4">
      <ul role="list" className="flex flex-wrap gap-x-6">
        {groups.map(({ id, heading }) => (
          <li key={id}><TextLink look="row" href={`#${id}`}>{heading}</TextLink></li>
        ))}
      </ul>
    </nav>
  );
}

/** `detailed` is for rows with more to say: the links start level with the name and stack in two columns. */
export default function Listings({ groups, detailed = false }: { groups: ListingGroup[]; detailed?: boolean }) {
  return groups.map((g) => (
    <section key={g.heading} id={g.id} className={`listing-group ${detailed ? 'is-detailed' : ''}`}>
      <div>
        <Title as="h2" look="section">{g.heading}</Title>
        {g.detail && <p className="mt-1 text-ash">{g.detail}</p>}
      </div>
      <ListingRows items={g.items} />
    </section>
  ));
}
