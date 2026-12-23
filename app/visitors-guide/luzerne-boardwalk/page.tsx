import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import MapDrawing from '@/components/MapDrawing';
import { KeySign } from '@/components/MapIcons';
import MapViewer from '@/components/MapViewer';
import drawing from '@/data/maps/drawn/luzerne-boardwalk.json';
import { boardwalkArrows, boardwalkDrive, boardwalkFacts, boardwalkLabels, boardwalkSigns } from '@/lib/boardwalk';

export const metadata: Metadata = {
  title: 'Luzerne Boardwalk | Oscoda County Chamber of Commerce',
  description:
    'A half-mile boardwalk through an old growth cedar swamp along the East Branch of Big Creek, just south of Luzerne, with a map and directions.',
  alternates: { canonical: '/visitors-guide/luzerne-boardwalk' },
};

export default function LuzerneBoardwalk() {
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
            <p className="script-accent">Just south of the village of Luzerne</p>
            <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>Luzerne Boardwalk</h1>
            <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
              The boardwalk winds through an old growth cedar swamp along the bottomlands of the East Branch of Big Creek,
              with towering cedars overhead and water underneath.
            </p>
            <div className="mt-8 event-details">
              {boardwalkFacts.map((f) => (
                <section key={f.title}>
                  <h2 className="text-xl md:text-2xl">{f.title}</h2>
                  <p className="text-lg leading-relaxed" style={{ color: 'var(--ash)' }}>{f.text}</p>
                </section>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 guide-photo aspect-[4/3] lg:aspect-[4/5] max-lg:order-first">
            <Image
              src="/photos/guide/luzerne-boardwalk.webp"
              alt="People walking along the Luzerne Boardwalk, with trees close on both sides"
              fill
              loading="eager"
              className="object-cover object-[50%_60%]"
              sizes="(max-width: 1024px) 100vw, 460px"
            />
          </div>
        </header>
      </div>

      <section className="pt-14 md:pt-20" aria-labelledby="map">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 id="map" className="text-3xl md:text-4xl">Map</h2>
        </div>
        <div className="map-wrap local-map">
          <MapViewer title="Luzerne Boardwalk" size={drawing} stops={boardwalkDrive}>
            <MapDrawing drawing={drawing} stops={boardwalkDrive} labels={boardwalkLabels} scale={{ text: '1/4 mile', length: 127.2 }} signs={boardwalkSigns} arrows={boardwalkArrows} />
          </MapViewer>
          <ul role="list" className="map-key">
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-route" d="M2 8h30" /></svg>The drive from Luzerne</li>
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-trail" d="M0 8h34" /></svg>Shore-to-Shore Trail</li>
            <li><KeySign sign="light" />Traffic light</li>
            <li><KeySign sign="parking" />Parking area</li>
            <li><KeySign sign="bridge" />Bridge</li>
          </ul>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pt-14 md:pt-20" aria-labelledby="directions">
        <h2 id="directions" className="text-3xl md:text-4xl">Getting there</h2>
        <ol className="river-stops">
          {boardwalkDrive.map((s, i) => (
            <li key={s.name}>
              <span className="map-number" aria-hidden="true">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl">{s.name}</h3>
                <p style={{ color: 'var(--ash)' }}>{s.offers}</p>
                {s.directions && (
                  <a href={s.directions} target="_blank" rel="noopener noreferrer" className="event-contact" aria-label={`Get directions to ${s.name}`}>
                    Get directions
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pt-14 md:pt-20 pb-20 md:pb-24" aria-labelledby="wildlife">
        <h2 id="wildlife" className="text-3xl md:text-4xl">Wildlife</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed" style={{ color: 'var(--ash)' }}>
          A tornado crossed this area in 1997 and uprooted some large white pine and cedar trees. These dead snags and
          downed timber attract woodpeckers and chickadees and provide cover for a variety of wildlife, including bears
          and bobcats.
        </p>
        <p className="mt-10 text-lg" style={{ color: 'var(--ash)' }}>
          Questions? Call the U.S. Forest Service, Mio District Ranger Station:{' '}
          <a href="tel:+19898263252" className="event-contact whitespace-nowrap">(989) 826-3252</a>
        </p>
        {/* Free to reuse for non-commercial use, as long as this credit and the license link stay */}
        <p className="mt-10 text-sm" style={{ color: 'var(--stone)' }}>
          Photo:{' '}
          <a href="https://www.flickr.com/photos/52998628@N00/3717032990" target="_blank" rel="noopener noreferrer" className="underline">&ldquo;On the Luzerne Boardwalk&rdquo; by orangeandbrown</a>,{' '}
          <a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY-NC-SA 2.0</a>, cropped
        </p>
      </section>
    </>
  );
}
