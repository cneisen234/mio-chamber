import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import MapDrawing from '@/components/MapDrawing';
import { KeySign } from '@/components/MapIcons';
import MapViewer from '@/components/MapViewer';
import RangerStation from '@/components/RangerStation';
import drawing from '@/data/maps/drawn/bull-gap.json';
import { bullGapFacts, bullGapFiles, bullGapLabels, bullGapParking, bullGapSigns } from '@/lib/bullGap';

export const metadata: Metadata = {
  title: 'Bull Gap Trail | Oscoda County Chamber of Commerce',
  description:
    '100 miles of ORV trail in Oscoda and Ogemaw counties, with a map, trailhead parking and directions, and the DNR’s official map and GPS file.',
  alternates: { canonical: '/visitors-guide/bull-gap-trail' },
};

export default function BullGapTrail() {
  return (
    <>
      <div className="container mx-auto max-w-6xl px-4 pt-10 md:pt-14">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li><Link href="/visitors-guide">Visitors Guide</Link></li>
          </ol>
        </nav>

        <header className="mt-6 md:mt-8 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="script-accent">Oscoda and Ogemaw counties</p>
            <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>Bull Gap Trail</h1>
            <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
              100 miles of ORV trail. The DNR now calls it the Mack Lake Motorized Trail, so you may see that name on maps
              and signs.
            </p>
            <div className="mt-8 event-details">
              {bullGapFacts.map((f) => (
                <section key={f.title}>
                  <h2 className="text-xl md:text-2xl">{f.title}</h2>
                  <p className="text-lg leading-relaxed" style={{ color: 'var(--ash)' }}>{f.text}</p>
                </section>
              ))}
              <RangerStation />
            </div>
          </div>
          <div className="lg:col-span-5 guide-photo aspect-[4/3] lg:aspect-[4/5] max-lg:order-first">
            <Image
              src="/photos/guide/mack-lake.webp"
              alt="A gravel drive curving through tall pines toward the water at Mack Lake Campground"
              fill
              loading="eager"
              className="object-cover object-[32%_50%]"
              sizes="(max-width: 1024px) 100vw, 460px"
            />
          </div>
        </header>
      </div>

      <section className="pt-14 md:pt-20" aria-labelledby="map">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 id="map" className="text-3xl md:text-4xl">Map</h2>
        </div>
        <div className="map-wrap trail-map">
          <MapViewer title="Bull Gap Trail" size={drawing} stops={bullGapParking} files={bullGapFiles}>
            <MapDrawing drawing={drawing} stops={bullGapParking} labels={bullGapLabels} scale={{ text: '2 miles', length: 154.2, right: 590 }} signs={bullGapSigns} north={[1340, 74]} />
          </MapViewer>
          <ul role="list" className="map-key">
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-trail" d="M2 8h30" /></svg>Bull Gap Trail</li>
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-joins" d="M0 8h34" /></svg>Connecting trails</li>
            <li><KeySign sign="atv" />ATV trail</li>
            <li><KeySign sign="parking" />Trailhead parking</li>
            <li><KeySign sign="gps" />Download a trail for your GPS app</li>
          </ul>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pt-14 md:pt-20 pb-20 md:pb-24" aria-labelledby="parking">
        <h2 id="parking" className="text-3xl md:text-4xl">Trailhead parking</h2>
        <ol className="river-stops">
          {bullGapParking.map((s, i) => (
            <li key={s.name}>
              <span className="map-number" aria-hidden="true">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl">{s.name}</h3>
                <p style={{ color: 'var(--ash)' }}>{s.offers}</p>
                <a href={s.directions} target="_blank" rel="noopener noreferrer" className="event-contact" aria-label={`Get directions to ${s.name}`}>
                  Get directions
                </a>
              </div>
            </li>
          ))}
        </ol>

        {/* The DNR's files stay on its own site: its policy doesn't allow copies on ours */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <a href="https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/_Archived/ORV/Maps-Trail/mack_lake_motorized_trail.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline">
            Official DNR map (PDF)
          </a>
          <a href={bullGapFiles[0].href} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Download for GPS apps
          </a>
        </div>
        {/* Public domain */}
        <p className="mt-10 text-sm" style={{ color: 'var(--stone)' }}>
          Photo: Mack Lake Campground, on the trail system. U.S. Forest Service
        </p>
      </section>
    </>
  );
}
