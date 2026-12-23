/** Who to ask about a trail: a row for a trail page's facts */
function Office({ name, page, address, phone }: { name: string; page: string; address: string; phone: string }) {
  return (
    <section>
      <h2 className="text-xl md:text-2xl">Questions</h2>
      <p className="text-lg leading-relaxed" style={{ color: 'var(--ash)' }}>
        <a href={page} target="_blank" rel="noopener noreferrer" className="event-contact">{name}</a>
        <br />
        {address}
        <br />
        <a href={`tel:+1${phone.replace(/\D/g, '')}`} className="event-contact whitespace-nowrap">{phone}</a>
      </p>
    </section>
  );
}

/** For trails in the national forest. The address and phone are from the Forest Service's page for the station. */
export default function RangerStation() {
  return (
    <Office
      name="Mio Ranger Station"
      page="https://www.fs.usda.gov/r09/huron-manistee/offices/mio-ranger-station-and-district"
      address="107 McKinley Road, Mio, MI 48647"
      phone="(989) 826-3252"
    />
  );
}

/** For trails in the state forest. The address and phone are from the DNR's list of forestry offices. */
export function DnrOffice() {
  return (
    <Office
      name="DNR Mio Field Office"
      page="https://www.michigan.gov/dnr/about/contact/forestry"
      address="191 S. Mt. Tom Road, Mio, MI 48647"
      phone="(989) 826-3211"
    />
  );
}
