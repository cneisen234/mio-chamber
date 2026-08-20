import Link from 'next/link';
import type { Metadata } from 'next';
import { pillars } from '@/lib/chamber';

export const metadata: Metadata = {
  title: 'Explore Oscoda County — Things to Do in Mio, Michigan',
  description:
    "Paddle the AuSable River, ride hundreds of miles of ORV trails, spot the rare Kirtland's Warbler, hunt the north woods, and explore Amish country — everything to do in Mio and Oscoda County, Michigan.",
};

const seasons = [
  {
    name: 'Spring',
    accent: 'var(--green-deep)',
    items: [
      "Kirtland's Warbler tours from the Mio Ranger District (mid-May–June)",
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

export default function Explore() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--sky) 0%, transparent 70%)', transform: 'translate(25%, -30%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(-25%, 30%)' }}
        />
        <div className="container mx-auto px-4 py-16 md:py-20 relative text-center flex flex-col items-center">
          <span className="script-accent mb-1">Get outside</span>
          <h1 className="text-4xl md:text-6xl" style={{ color: 'var(--navy)' }}>
            Explore Oscoda County
          </h1>
          <div className="divider-spark mt-6" />
          <p className="mt-6 text-lg max-w-2xl" style={{ color: 'var(--ash)' }}>
            Deep in the AuSable River Valley and the heart of the Huron National Forest,
            Mio is a four-season basecamp for the outdoors — and a genuinely rare bird.
          </p>
        </div>
      </section>

      {/* The four pillars */}
      <section className="pb-4 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid sm:grid-cols-2 gap-6">
            {pillars.map((p) => (
              <div key={p.id} className="card p-8">
                <div className="w-12 h-12 rounded-full mb-4" style={{ backgroundColor: p.accentVar }} />
                <h2 className="text-2xl mb-2" style={{ color: 'var(--navy)' }}>{p.title}</h2>
                <p className="leading-relaxed" style={{ color: 'var(--ash)' }}>{p.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kirtland's Warbler spotlight */}
      <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          <div className="card p-8 md:p-10 relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-56 h-56 rounded-full opacity-10 blur-2xl pointer-events-none"
              style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)' }}
            />
            <span className="badge mb-4">Only in Michigan&apos;s jack pines</span>
            <h2 className="text-2xl md:text-3xl mb-4" style={{ color: 'var(--navy)' }}>
              See a bird found almost nowhere else on Earth
            </h2>
            <p className="text-lg leading-relaxed mb-4" style={{ color: 'var(--ash)' }}>
              The Kirtland&apos;s Warbler nests in only a handful of places worldwide — and Oscoda
              County is one of them. Each spring, guided tours head out from the{' '}
              <strong style={{ color: 'var(--navy)' }}>Mio Ranger District</strong> of the
              Huron-Manistee National Forest to find them. Birders fly in from around the world;
              for us, it&apos;s right down the road.
            </p>
            <p className="text-sm" style={{ color: 'var(--stone)' }}>
              Tours typically run mid-May through June. Confirm current dates with the Mio Ranger
              District before you go.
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
            <div className="divider-spark divider-spark-on-paper mt-5" />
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
      <section className="section-padding text-center" style={{ backgroundColor: 'var(--navy)' }}>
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
