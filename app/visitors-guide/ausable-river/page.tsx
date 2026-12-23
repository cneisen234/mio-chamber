import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import MapDrawing from '@/components/MapDrawing';
import { Amenities, KeySign } from '@/components/MapIcons';
import MapViewer from '@/components/MapViewer';
import drawing from '@/data/maps/drawn/ausable-river.json';
import { ausableFishing, ausableMapLabels, ausableStops } from '@/lib/ausable';

export const metadata: Metadata = {
  title: 'AuSable River Map | Oscoda County Chamber of Commerce',
  description:
    'A map of the AuSable River from Mio to the 4001 Bridge, with canoe access, boat ramps, campgrounds, fishing, picnic areas and scenic overlooks.',
  alternates: { canonical: '/visitors-guide/ausable-river' },
};

export default function AuSableRiver() {
  return (
    <>
      <div className="container mx-auto max-w-6xl px-4 pt-10 md:pt-14">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li><Link href="/visitors-guide">Visitors Guide</Link></li>
          </ol>
        </nav>

        <header className="mt-6 md:mt-8 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="script-accent">A National Scenic River</p>
            <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>AuSable River</h1>
            <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
              Where to launch, camp, fish or take in the view, from Mio to the 4001 Bridge. This stretch runs through the
              Huron-Manistee National Forests, in the Mio Ranger District.
            </p>
          </div>
          <div className="lg:col-span-7 guide-photo aspect-[16/10]">
            <Image
              src="/photos/guide/ausable-canoe.webp"
              alt="Two people in a canoe on the AuSable River, framed by green trees"
              fill
              loading="eager"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 650px"
            />
          </div>
        </header>
      </div>

      <section className="pt-14 md:pt-20" aria-labelledby="map">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 id="map" className="text-3xl md:text-4xl">Map</h2>
        </div>
        <div className="map-wrap">
          <MapViewer title="AuSable River" size={drawing} stops={ausableStops}>
            <MapDrawing drawing={drawing} stops={ausableStops} signs={ausableFishing} labels={ausableMapLabels} scale={{ text: '1 mile', length: 94.1 }} />
          </MapViewer>
          <ul role="list" className="map-key">
            <li><KeySign sign="fishing" />More fishing access</li>
            <li><KeySign sign="ranger" />Mio Ranger Station</li>
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-trail" d="M0 8h34" /></svg>Non-motorized trails</li>
          </ul>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pt-14 md:pt-20 pb-20 md:pb-24" aria-labelledby="stops">
        <h2 id="stops" className="text-3xl md:text-4xl">Stops along the river</h2>
        <ol className="river-stops">
          {ausableStops.map((s, i) => (
            <li key={s.name}>
              <span className="map-number" aria-hidden="true">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl">{s.name}</h3>
                {s.has && <Amenities has={s.has} />}
                {s.directions && (
                  <a href={s.directions} target="_blank" rel="noopener noreferrer" className="event-contact" aria-label={`Get directions to ${s.name}`}>
                    Get directions
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
          <a
            href="https://cdn.recreation.gov/public/2024/01/29/18/02/10214374_bf92f4cf-804b-41c4-bf00-abda0b2be434.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Official Forest Service map (PDF)
          </a>
          <p className="text-sm" style={{ color: 'var(--stone)' }}>Stop information and photo: U.S. Forest Service</p>
        </div>
      </section>
    </>
  );
}
