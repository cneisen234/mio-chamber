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
    <a href={`tel:+1${phone.replace(/\D/g, '')}`} className="listing-link" aria-label={`Call ${name}, ${phone}`}>
      {phone}
    </a>
  );
}

export function DirectionsLink({ name, destination }: { name: string; destination: string }) {
  return (
    <a
      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="listing-link"
      aria-label={`Get directions to ${name}`}
    >
      Get directions
    </a>
  );
}

export function ListingRows({ items }: { items: Listing[] }) {
  return (
    <ul role="list">
      {items.map((item) => (
        <li key={item.name} className="listing">
          <div className="listing-place">
            <h3 className="text-xl">{item.name}</h3>
            {item.address && <p style={{ color: 'var(--ash)' }}>{item.address}</p>}
            {item.note && <p>{item.note}</p>}
            {/* The address itself, because a bare "Email" does nothing for people with no mail program (Chris, 2026-12-22) */}
            {item.email && (
              <a href={`mailto:${item.email}`} className="listing-link" aria-label={`Email ${item.name}, ${item.email}`}>
                {/* On the narrowest phones a long address breaks after the @ */}
                <span className="max-sm:whitespace-normal">{item.email.split('@')[0]}@<wbr />{item.email.split('@')[1]}</span>
              </a>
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
              <a href={item.website} target="_blank" rel="noopener noreferrer" className="listing-link" aria-label={`Website for ${item.name}`}>
                Website
              </a>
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
          <li key={id}><a href={`#${id}`} className="listing-link">{heading}</a></li>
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
        <h2 className="text-3xl md:text-4xl">{g.heading}</h2>
        {g.detail && <p className="mt-1" style={{ color: 'var(--ash)' }}>{g.detail}</p>}
      </div>
      <ListingRows items={g.items} />
    </section>
  ));
}
