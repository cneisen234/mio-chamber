import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import MapDrawing, { MotoLine, OrvLine } from '@/components/MapDrawing';
import { KeySign } from '@/components/MapIcons';
import MapViewer from '@/components/MapViewer';
import { DnrOffice } from '@/components/RangerStation';
import drawing from '@/data/maps/drawn/orv-trail.json';
import { orvArrows, orvFacts, orvFiles, orvLabels, orvMotorcycle, orvSigns, orvStops } from '@/lib/orvTrail';

export const metadata: Metadata = {
  title: 'ORV Trail & Route | Oscoda County Chamber of Commerce',
  description:
    '25 miles of ATV trail and 15 miles of ORV route in Oscoda County, Michigan, with a map, trailhead parking, and the DNR’s official map and GPS files.',
  alternates: { canonical: '/visitors-guide/orv-trail' },
};

export default function OrvTrail() {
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
            <p className="script-accent">Oscoda County</p>
            <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>ORV Trail &amp; Route</h1>
            <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
              25 miles of ATV trail and 15 miles of ORV route. The DNR calls them the Mio Trail and the Mio Route, so look for
              those names on maps and signs.
            </p>
            <div className="mt-8 event-details">
              {orvFacts.map((f) => (
                <section key={f.title}>
                  <h2 className="text-xl md:text-2xl">{f.title}</h2>
                  <p className="text-lg leading-relaxed" style={{ color: 'var(--ash)' }}>{f.text}</p>
                </section>
              ))}
              <DnrOffice />
            </div>
          </div>
          <div className="lg:col-span-5 guide-photo aspect-[4/3] lg:aspect-[4/5] max-lg:order-first">
            <Image
              src="/photos/guide/orv-riders.webp"
              alt="Two dirt bike riders kicking up dust on a sandy trail through tall pines"
              fill
              loading="eager"
              className="object-cover object-[70%_50%]"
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
          <MapViewer title="ORV Trail & Route" size={drawing} stops={orvStops} files={orvFiles}>
            <MapDrawing drawing={drawing} stops={orvStops} labels={orvLabels} scale={{ text: '1/2 mile', length: 80.4, right: 570, bottom: 1132 }} signs={orvSigns} arrows={orvArrows} north={[1350, 330]} />
          </MapViewer>
          <ul role="list" className="map-key">
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-trail" d="M2 8h30" /></svg><KeySign sign="atv" />ATV trail</li>
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><OrvLine d="M2 8h30" /></svg><KeySign sign="orv" />ORV route</li>
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><MotoLine d="M5 8h24.1" /></svg><KeySign sign="moto" />Motorcycle trail</li>
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><MotoLine d="M5 8h24.1" plated /></svg><KeySign sign="plated" />Motorcycle trail, Secretary of State license</li>
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-cross" d="M0 8h34" /></svg>Michigan Cross Country Cycle Trail</li>
            <li><KeySign sign="parking" />Trailhead parking</li>
            <li><KeySign sign="camp" />State forest campground</li>
            <li><KeySign sign="gps" />Download a trail for your GPS app</li>
          </ul>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pt-14 md:pt-20 pb-20 md:pb-24" aria-labelledby="start">
        <h2 id="start" className="text-3xl md:text-4xl">Parking and camping</h2>
        <ol className="river-stops">
          {orvStops.map((s, i) => (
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

        <h2 className="mt-14 md:mt-20 text-3xl md:text-4xl">Connecting motorcycle trails</h2>
        <div className="mt-6 event-details">
          {orvMotorcycle.map((m) => (
            <section key={m.name}>
              <h3 className="text-xl md:text-2xl">{m.name}</h3>
              <div>
                <p className="text-lg leading-relaxed" style={{ color: 'var(--ash)' }}>{m.text}</p>
                {m.gps && (
                  <a href={m.gps} target="_blank" rel="noopener noreferrer" className="event-contact" aria-label={`Download for GPS apps: ${m.name}`}>
                    Download for GPS apps
                  </a>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* The DNR's files stay on its own site: its policy doesn't allow copies on ours */}
        <div className="mt-12 flex flex-col sm:flex-row flex-wrap gap-4">
          <a href="https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/_Archived/ORV/Maps-Trail/mio_trail_and_route.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline">
            Official DNR map (PDF)
          </a>
          <a href={orvFiles[0].href} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Trail for GPS apps
          </a>
          <a href={orvFiles[1].href} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Route for GPS apps
          </a>
        </div>
        {/* Public domain */}
        <p className="mt-10 text-sm" style={{ color: 'var(--stone)' }}>
          Photo: Cedar Creek Motorsport Trail, Huron-Manistee National Forests. U.S. Forest Service
        </p>
      </section>
    </>
  );
}
