import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import River, { RiverBend } from '@/components/River';
import { trailStops, townStops, waterStops, type GuideStop } from '@/lib/guide';

export const metadata: Metadata = {
  title: 'Visitors Guide — Oscoda County Chamber of Commerce',
  description:
    'Trail and river maps, lakes, fishing, dining, lodging, shopping and events in Mio and Oscoda County, Michigan.',
  alternates: { canonical: '/visitors-guide' },
};

const seasons = [
  {
    name: 'Spring',
    accent: 'var(--green-deep)',
    items: [
      "Kirtland's Warbler tours from the Mio Ranger Station",
      'Trout opener on the AuSable River',
      'Morel hunting in the jack pines',
      'Birding & wildflowers in the Huron National Forest',
    ],
  },
  {
    name: 'Summer',
    accent: 'var(--sky-deep)',
    items: [
      'Kayak, canoe & tube floats down the AuSable',
      'Fishing Mio Pond and the river below the dam',
      '4th of July parade & fireworks over Mio Pond',
      'Camping, hiking & ORV riding',
    ],
  },
  {
    name: 'Fall',
    accent: 'var(--navy)',
    items: [
      'Peak color drives through the north woods',
      'Firearm & archery deer season — deer camp country',
      'Amish country shops in Mio & Fairview',
      'Harvest events and the holiday parade',
    ],
  },
  {
    name: 'Winter',
    accent: 'var(--sky-deep)',
    items: [
      'Snowmobiling the county trail network',
      'Ice fishing on area lakes',
      'Cross-country skiing & snowshoeing',
      'Cozy small-town shopping & dining',
    ],
  },
];

function Stops({ stops }: { stops: GuideStop[] }) {
  return (
    <ul role="list" className="stops">
      {stops.map((s) => (
        <li key={s.href}>
          <Link href={s.href} className="card stop">
            <span className="stop-name">{s.name}</span>
            <span className="stop-line">{s.line}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function VisitorsGuide() {
  return (
    <>
      <div className="relative overflow-hidden">
        {/* Hero */}
        <section className="container mx-auto max-w-6xl px-4 pt-14 md:pt-20 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-4">
              <p className="script-accent">Explore Oscoda County</p>
              <h1 className="mt-2 text-5xl md:text-7xl" style={{ color: 'var(--navy)' }}>
                Visitors Guide
              </h1>
              <p className="mt-6 text-lg md:text-xl max-w-xl text-pretty" style={{ color: 'var(--ash)' }}>
                Deep in the AuSable River Valley and the heart of the Huron National Forest,
                Mio is a four-season basecamp for the outdoors.
              </p>
            </div>
            <div className="lg:col-span-8 guide-photo aspect-[16/10]">
              <Image
                src="/photos/guide/highbanks-sunset.webp"
                alt="Sunset reflected in the AuSable River from the Highbanks Overlook"
                fill
                loading="eager"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 740px"
              />
            </div>
          </div>
        </section>

        {/* The river from the seal, with everything in the guide along its banks */}
        <div className="container mx-auto max-w-6xl px-4">
          <div className="river-run">
            <River />

            <section className="bank bank-left" aria-labelledby="trails">
              <RiverBend section="trails" />
              <div className="bank-stops">
                <h2 id="trails" className="bank-title">Trails and maps</h2>
                <Stops stops={trailStops} />
              </div>
              <div className="bank-photo guide-photo">
                <Image
                  src="/photos/guide/ausable-canoe.webp"
                  alt="Two people in a canoe on the AuSable River, framed by green trees"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 85vw, 380px"
                />
              </div>
            </section>

            <section className="bank bank-right" aria-labelledby="town">
              <RiverBend section="town" />
              <div className="bank-stops">
                <h2 id="town" className="bank-title">Eat, stay and shop</h2>
                <Stops stops={townStops} />
              </div>
              <div className="bank-photo guide-photo">
                <Image
                  src="/photos/guide/river-dune-campground.webp"
                  alt="Tents behind a rail fence at River Dune Campground"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 85vw, 380px"
                />
              </div>
            </section>

            <section className="pool" aria-labelledby="water">
              <RiverBend section="water" />
              <h2 id="water" className="bank-title">Lakes, fishing and events</h2>
              <ul role="list" className="pool-stops">
                {waterStops.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="card stop stop-photo">
                      <span className="stop-shot">
                        <Image
                          src={s.photo}
                          alt={s.alt}
                          fill
                          className="object-cover"
                          style={{ objectPosition: s.position }}
                          sizes="(max-width: 1024px) 85vw, 360px"
                        />
                      </span>
                      <span className="stop-name">{s.name}</span>
                      <span className="stop-line">{s.line}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          {/* Mark Bialek's photo is free to use with this credit; the Forest Service asks for one */}
          <p className="text-sm pt-6" style={{ color: 'var(--stone)' }}>
            Canoe marathon photo by{' '}
            <a href="https://www.markbialek.com" target="_blank" rel="noopener noreferrer" className="underline">Mark Bialek</a>.
            River and campground photos by the U.S. Forest Service.
          </p>
        </div>
      </div>

      {/* Kirtland's Warbler spotlight */}
      <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          <div className="card p-8 md:p-10 relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-56 h-56 rounded-full opacity-10 blur-2xl pointer-events-none"
              style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)' }}
            />
            <span className="badge mb-4">Nests in our jack pines</span>
            <h2 className="text-2xl md:text-3xl mb-4" style={{ color: 'var(--navy)' }}>
              See a bird found almost nowhere else on Earth
            </h2>
            <p className="text-lg leading-relaxed mb-4" style={{ color: 'var(--ash)' }}>
              The Kirtland&apos;s Warbler nests in only a handful of places worldwide, and Oscoda
              County is one of them. The{' '}
              <strong style={{ color: 'var(--navy)' }}>Mio Ranger District</strong> of the
              Huron-Manistee National Forests runs guided tours to find them.
            </p>
            <p className="text-sm" style={{ color: 'var(--stone)' }}>
              The 2026 tours ran daily May 15 to 31 and needed a reservation. For next season&apos;s
              dates, call the Mio Ranger District at (989)&nbsp;826-3252.
            </p>
          </div>
        </div>
      </section>

      {/* Seasons */}
      <section className="section-padding" style={{ backgroundColor: 'var(--paper)' }}>
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="eyebrow mb-3">All year round</span>
            <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>Something for every season</h2>
            <div className="divider-spark mt-5" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasons.map((s) => (
              <div key={s.name} className="card p-6">
                <h3 className="text-xl mb-4 pb-3 border-b" style={{ color: s.accent, borderColor: 'var(--border)' }}>
                  {s.name}
                </h3>
                <ul className="space-y-3">
                  {s.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-snug" style={{ color: 'var(--ash)' }}>
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.accent }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band-navy section-padding text-center" style={{ backgroundColor: 'var(--navy)' }}>
        <div className="container mx-auto max-w-2xl flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: 'var(--bone)' }}>
            Planning a visit?
          </h2>
          <p className="text-lg mb-8" style={{ color: 'var(--bone)', opacity: 0.85 }}>
            We&apos;re happy to help you find lodging, an outfitter, or the best spot to put in.
            Just reach out — that&apos;s what we&apos;re here for.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="btn-green text-base">Ask the Chamber</Link>
            <Link href="/events" className="btn-outline btn-outline-cream text-base">See what&apos;s happening</Link>
          </div>
        </div>
      </section>
    </>
  );
}
