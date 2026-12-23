import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import MapDrawing from '@/components/MapDrawing';
import { KeySign } from '@/components/MapIcons';
import MapViewer from '@/components/MapViewer';
import RangerStation from '@/components/RangerStation';
import drawing from '@/data/maps/drawn/wolf-creek.json';
import { wolfCreekAccess, wolfCreekFacts, wolfCreekLabels, wolfCreekPosts, wolfCreekSigns } from '@/lib/wolfCreek';

export const metadata: Metadata = {
  title: 'Wolf Creek Trail System | Oscoda County Chamber of Commerce',
  description:
    'Loop trails along the AuSable River in Mio for walking, biking, cross-country skiing and snowshoeing, with a map of the numbered posts and where to park.',
  alternates: { canonical: '/visitors-guide/wolf-creek-trail' },
};

export default function WolfCreekTrail() {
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
            <p className="script-accent">In the Huron-Manistee National Forests</p>
            <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>Wolf Creek Trail System</h1>
            <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ash)' }}>
              This semi-primitive loop system is a peaceful escape into nature within the AuSable River corridor.
            </p>
            <div className="mt-8 event-details">
              {wolfCreekFacts.map((f) => (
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
              src="/photos/guide/ausable-sunset.webp"
              alt="Low sun over the AuSable River, seen through pines from behind a wood rail fence"
              fill
              loading="eager"
              className="object-cover object-[50%_62%]"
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
          <MapViewer title="Wolf Creek Trail System" size={drawing} stops={wolfCreekPosts}>
            <MapDrawing drawing={drawing} stops={wolfCreekPosts} labels={wolfCreekLabels} scale={{ text: '1/4 mile', length: 181.8 }} signs={wolfCreekSigns} />
          </MapViewer>
          <ul role="list" className="map-key">
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-trail" d="M0 8h34" /></svg>Trail</li>
            <li><span className="map-number is-key" aria-hidden="true">#</span>Numbered post</li>
            <li><KeySign sign="trailhead" />Trailhead</li>
            <li><KeySign sign="parking" />Parking</li>
            <li><KeySign sign="ranger" />Ranger station</li>
            <li><KeySign sign="bridge" />Bridge</li>
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-boards" d="M2 8h30" /><path className="map-planks" d="M2 8h30" /></svg>Boardwalk</li>
            <li><svg viewBox="0 0 34 16" aria-hidden="true"><path className="map-power" d="M0 8h34" /></svg>Power line</li>
          </ul>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pt-14 md:pt-20" aria-labelledby="access">
        <h2 id="access" className="text-3xl md:text-4xl">Access points</h2>
        <div className="mt-6 event-details">
          {wolfCreekAccess.map((a) => (
            <section key={a.name}>
              <h3 className="text-xl md:text-2xl">{a.name}</h3>
              <div>
                <p className="text-lg leading-relaxed" style={{ color: 'var(--ash)' }}>{a.text}</p>
                <a href={a.directions} target="_blank" rel="noopener noreferrer" className="event-contact" aria-label={`Get directions to ${a.name}`}>
                  Get directions
                </a>
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pt-14 md:pt-20 pb-20 md:pb-24" aria-labelledby="posts">
        <h2 id="posts" className="text-3xl md:text-4xl">Distances between posts</h2>
        <ol className="river-stops">
          {wolfCreekPosts.map((s, i) => (
            <li key={s.name}>
              <span className="map-number" aria-hidden="true">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl">{s.name}</h3>
                <p style={{ color: 'var(--ash)' }}>{s.offers}</p>
              </div>
            </li>
          ))}
        </ol>
        {/* Public domain. It shows the river, not the trail, so the credit says so. */}
        <p className="mt-10 text-sm" style={{ color: 'var(--stone)' }}>
          Photo: the AuSable River in the Mio Ranger District, by Maille O&rsquo;Toole, U.S. Forest Service
        </p>
      </section>
    </>
  );
}
