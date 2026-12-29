import type { Metadata } from 'next';
import Image from 'next/image';
import { Button, ButtonRow, TextLink } from '@/components/Button';
import Card from '@/components/Card';
import { Credit } from '@/components/Guide';
import { EndBand, Section, SectionHead } from '@/components/Page';
import Photo from '@/components/Photo';
import River, { RiverBend } from '@/components/River';
import Title from '@/components/Title';
import { ACCENTS, type Accent } from '@/lib/accents';
import { type GuideStop, townStops, trailStops, waterStops } from '@/lib/guide';

export const metadata: Metadata = {
  title: 'Visitors Guide',
  description:
    'Trail and river maps, lakes, fishing, dining, lodging, shopping and events in Mio and Oscoda County, Michigan.',
  alternates: { canonical: '/visitors-guide' },
};

const seasons: { name: string; accent: Accent; items: string[] }[] = [
  {
    name: 'Spring',
    accent: 'green',
    items: [
      "Kirtland's Warbler tours from the Mio Ranger Station",
      'Trout opener on the AuSable River',
      'Morel hunting in the jack pines',
      'Birding & wildflowers in the Huron National Forest',
    ],
  },
  {
    name: 'Summer',
    accent: 'sky',
    items: [
      'Kayak, canoe & tube floats down the AuSable',
      'Fishing Mio Pond and the river below the dam',
      '4th of July parade & fireworks over Mio Pond',
      'Camping, hiking & ORV riding',
    ],
  },
  {
    name: 'Fall',
    accent: 'navy',
    items: [
      'Peak color drives through the north woods',
      'Firearm & archery deer season — deer camp country',
      'Amish country shops in Mio & Fairview',
      'Harvest events and the holiday parade',
    ],
  },
  {
    name: 'Winter',
    accent: 'sky',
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
          <Card look="stop" href={s.href}>
            <StopWords stop={s} />
          </Card>
        </li>
      ))}
    </ul>
  );
}

const StopWords = ({ stop }: { stop: GuideStop }) => (
  <>
    <span className="stop-name">{stop.name}</span>
    <span className="stop-line">{stop.line}</span>
  </>
);

export default function VisitorsGuide() {
  return (
    <>
      <div className="relative overflow-hidden">
        <section className="relative z-10 container mx-auto max-w-6xl px-4 pt-14 md:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="script-accent">Explore Oscoda County</p>
              <Title as="h1" look="guide">Visitors Guide</Title>
              <p className="mt-6 max-w-xl text-lg text-pretty text-ash md:text-xl">
                Deep in the AuSable River Valley and the heart of the Huron National Forest,
                Mio is a four-season basecamp for the outdoors.
              </p>
            </div>
            <div className="lg:col-span-8">
              <Photo
                src="/photos/guide/highbanks-sunset.webp"
                alt="Sunset reflected in the AuSable River from the Highbanks Overlook"
                shape="wide"
                first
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
                <Title as="h2" look="bank" id="trails">Trails and maps</Title>
                <Stops stops={trailStops} />
              </div>
              <div className="bank-photo">
                <Photo src="/photos/guide/ausable-canoe.webp" alt="Two people in a canoe on the AuSable River, framed by green trees" shape="bank" sizes="(max-width: 1024px) 85vw, 380px" />
              </div>
            </section>

            <section className="bank bank-right" aria-labelledby="town">
              <RiverBend section="town" />
              <div className="bank-stops">
                <Title as="h2" look="bank" id="town">Eat, stay and shop</Title>
                <Stops stops={townStops} />
              </div>
              <div className="bank-photo">
                <Photo src="/photos/guide/river-dune-campground.webp" alt="Tents behind a rail fence at River Dune Campground" shape="bank" sizes="(max-width: 1024px) 85vw, 380px" />
              </div>
            </section>

            <section className="pool" aria-labelledby="water">
              <RiverBend section="water" />
              <Title as="h2" look="bank" id="water">Lakes, fishing and events</Title>
              <ul role="list" className="pool-stops">
                {waterStops.map((s) => (
                  <li key={s.href}>
                    <Card look="stopPhoto" href={s.href}>
                      <span className="stop-shot">
                        <Image src={s.photo} alt={s.alt} fill className="object-cover" style={{ objectPosition: s.position }} sizes="(max-width: 1024px) 85vw, 360px" />
                      </span>
                      <StopWords stop={s} />
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          {/* Mark Bialek's photo is free to use with this credit; the Forest Service asks for one */}
          <div className="pt-6">
            <Credit>
              Canoe marathon photo by <TextLink look="underlined" href="https://www.markbialek.com">Mark Bialek</TextLink>.
              River and campground photos by the U.S. Forest Service.
            </Credit>
          </div>
        </div>
      </div>

      <Section width="text">
        <Card look="spotlight">
          <div className="glow-spot" />
          <span className="badge mb-4">Nests in our jack pines</span>
          <Title as="h2" look="panel">See a bird found almost nowhere else on Earth</Title>
          <p className="mb-4 text-lg leading-relaxed text-ash">
            The Kirtland&apos;s Warbler nests in only a handful of places worldwide, and Oscoda
            County is one of them. The{' '}
            <strong className="text-navy">Mio Ranger District</strong> of the
            Huron-Manistee National Forests runs guided tours to find them.
          </p>
          <Credit>
            The 2026 tours ran daily May 15 to 31 and needed a reservation. For next season&apos;s
            dates, call the Mio Ranger District at (989)&nbsp;826-3252.
          </Credit>
        </Card>
      </Section>

      <Section width="wide" paper>
        <SectionHead eyebrow="All year round" title="Something for every season" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {seasons.map((s) => (
            <Card key={s.name} look="small">
              <Title as="h3" look="ruled" color={s.accent}>{s.name}</Title>
              <ul className="space-y-3">
                {s.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-snug text-ash">
                    <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${ACCENTS[s.accent].fill}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <EndBand
        title="Planning a visit?"
        buttons={
          <ButtonRow>
            <Button look="green" href="/contact">Ask the Chamber</Button>
            <Button look="cream" href="/events">See what&apos;s happening</Button>
          </ButtonRow>
        }
      >
        We&apos;re happy to help you find lodging, an outfitter, or the best spot to put in.
        Just reach out — that&apos;s what we&apos;re here for.
      </EndBand>
    </>
  );
}
