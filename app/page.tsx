import type { Metadata } from 'next';
import { Button, ButtonRow } from '@/components/Button';
import Card from '@/components/Card';
import ComingUp from '@/components/ComingUp';
import CommunityPhotos from '@/components/CommunityPhotos';
import Glow from '@/components/Glow';
import { IconDisc } from '@/components/Icon';
import { Seal } from '@/components/Logo';
import { Eyebrow, Marker, Section, SectionHead } from '@/components/Page';
import Title from '@/components/Title';
import { ACCENTS } from '@/lib/accents';
import { chamber, memberDirectory, pillars } from '@/lib/chamber';
import { todayInMichigan } from '@/lib/dates';

const members = memberDirectory.flatMap((g) => g.members);

export const revalidate = 3600; // an hour

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Glow look="home" />
        <Glow look="homeLow" />
        <div className="dot-texture" />

        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <div className="grid items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="script-accent fade-in-up">Welcome to Oscoda County</p>
              <div className="fade-in-up stagger-1">
                <Title as="h1" look="home">
                  The Chamber of Commerce for <span className="text-green-deep">Mio, Michigan</span>.
                </Title>
              </div>
              <p className="fade-in-up stagger-2 mt-6 max-w-xl text-lg text-ash md:text-xl">{chamber.blurb}</p>
              <div className="fade-in-up stagger-3 mt-8">
                <ButtonRow>
                  <Button href="/visitors-guide">See the Visitors Guide</Button>
                  <Button look="outline" href="/events">See Upcoming Events</Button>
                </ButtonRow>
              </div>
              <p className="fade-in-up stagger-4 mt-8 font-marker text-4xl text-green-deep">{chamber.tagline}</p>
            </div>

            <div className="fade-in-up stagger-2 flex justify-center md:col-span-5">
              <div className="relative">
                <div className="glow-behind" />
                <Seal look="home" alt="Chamber of Commerce for Oscoda County seal" first />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section width="page" paper>
        <SectionHead title="Who we're here for" />
        <div className="grid gap-8 md:grid-cols-2">
          <Card look="large">
            <IconDisc name="pin" look="audience" color="sky" />
            <Title as="h3" look="audience">Just visiting?</Title>
            <p className="mb-6 leading-relaxed text-ash">We&apos;ll point you to the best places to paddle, ride, eat, and explore.</p>
            <div className="mt-auto flex">
              <Button small href="/visitors-guide">Plan your trip</Button>
            </div>
          </Card>

          <Card look="large">
            <IconDisc name="shop" look="audience" color="green" />
            <Title as="h3" look="audience">Own a business?</Title>
            <p className="mb-6 leading-relaxed text-ash">
              We celebrate your grand openings, send visitors your way, and bring the
              whole county&apos;s business community together.
            </p>
            <div className="mt-auto flex">
              <Button look="green" small href="/membership">Join the Chamber</Button>
            </div>
          </Card>
        </div>
      </Section>

      <Section width="page">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow mb-2 block">Mark your calendar</span>
            <Title as="h2" look="section">Coming up</Title>
          </div>
          <div className="flex">
            <Button look="outline" small href="/events">All events</Button>
          </div>
        </div>
        <ComingUp drawn={todayInMichigan()} as="h3" />
      </Section>

      <Section width="wide" paper>
        <SectionHead eyebrow="Right out our back door" title="It's all in the seal" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <Card key={p.title} look="small">
              <div className={`mb-4 size-11 rounded-full ${ACCENTS[p.accent].fill}`} />
              <Title as="h3" look="card">{p.title}</Title>
              <p className="text-sm leading-relaxed text-ash">{p.blurb}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button small href="/visitors-guide">See the Visitors Guide</Button>
        </div>
      </Section>

      <CommunityPhotos title="Around the county" />

      <Section width="page" paper>
        <div className="text-center">
          <Eyebrow>Proud to represent</Eyebrow>
          <Title as="h2" look="members">Our members &amp; supporters</Title>
          <div className="flex flex-wrap justify-center gap-2.5">
            {members.map((m) =>
              m.url ? (
                <a key={m.name} href={m.url} target="_blank" rel="noopener noreferrer" className="member-pill hover:underline">{m.name}</a>
              ) : (
                <span key={m.name} className="member-pill">{m.name}</span>
              ),
            )}
          </div>
          <div className="mt-9">
            <Button small href="/membership">See all members &amp; join</Button>
          </div>
        </div>
      </Section>

      <section className="band-navy relative overflow-hidden">
        <Glow look="banner" />
        <div className="relative container mx-auto px-4 py-16 md:py-20">
          <div className="max-w-3xl">
            <Marker>We need you!</Marker>
            <Title as="h2" look="banner" color="bone">A few hours can make a big difference</Title>
            <p className="mb-8 text-lg text-bone opacity-85">
              Answer phones, greet visitors, help with events, or lend a hand around the
              office — on a schedule that works for you.
            </p>
            <ButtonRow>
              <Button look="green" href="/volunteer">Become a volunteer</Button>
              <Button look="cream" href="/contact">Get in touch</Button>
            </ButtonRow>
          </div>
        </div>
      </section>
    </>
  );
}
