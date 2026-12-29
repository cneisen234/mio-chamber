import type { Metadata } from 'next';
import { Button, ButtonRow } from '@/components/Button';
import Card from '@/components/Card';
import CommunityPhotos from '@/components/CommunityPhotos';
import Glow from '@/components/Glow';
import { Seal } from '@/components/Logo';
import { EndBand, Section, SectionHead } from '@/components/Page';
import Title from '@/components/Title';
import { chamber } from '@/lib/chamber';

export const metadata: Metadata = {
  title: 'About',
  description:
    'The Chamber of Commerce for Oscoda County is a volunteer-run nonprofit in Mio, Michigan, promoting local businesses and community events. Here for anyone visiting or living in the county.',
  alternates: { canonical: '/about' },
};

const doesWhat = [
  {
    title: 'Champion local business',
    body: 'From grand openings to milestones, we celebrate the shops, makers, and family businesses that give Oscoda County its character.',
  },
  {
    title: 'Bring the community together',
    body: 'Parades, fireworks, trivia nights, and the annual wine tasting — we help put on the events in downtown Mio.',
  },
  {
    title: 'Welcome visitors',
    body: 'We point paddlers, riders, hunters, and birders toward the best of the county — and toward our member businesses.',
  },
  {
    title: 'Connect neighbors',
    body: 'New in town or here for generations, the chamber helps the whole county stay in touch.',
  },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Glow look="pageSky" />
        <div className="relative container mx-auto px-4 py-16 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <span className="script-accent mb-1 block">Who we are</span>
              <Title as="h1" look="page">The Chamber of Commerce for Oscoda County</Title>
              <p className="mt-6 text-lg text-ash">
                We&apos;re a volunteer-run nonprofit based in Mio, the county seat. We help promote
                the businesses and events that make this place worth living in and worth visiting.
              </p>
              <p className="mt-4 text-lg text-ash">
                Whether you&apos;re passing through on the AuSable or you&apos;ve called the north
                woods home for decades, we&apos;re here for you. So come on in and enjoy yourself
                here in the county.
              </p>
              <p className="mt-6 font-marker text-4xl text-green-deep">{chamber.tagline}</p>
            </div>
            <div className="flex justify-center md:col-span-5">
              <Seal look="about" alt="Chamber of Commerce for Oscoda County seal" />
            </div>
          </div>
        </div>
      </section>

      <Section width="page" paper>
        <SectionHead eyebrow="What we do" title="How we help" />
        <div className="grid gap-6 sm:grid-cols-2">
          {doesWhat.map((d) => (
            <Card key={d.title} look="medium">
              <Title as="h3" look="card">{d.title}</Title>
              <p className="leading-relaxed text-ash">{d.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <CommunityPhotos eyebrow="Around the county" title="Life in Mio" />

      <EndBand
        title="Come say hello"
        buttons={
          <ButtonRow>
            <Button look="green" href="/contact">Contact us</Button>
            <Button look="cream" href="/volunteer">Get involved</Button>
          </ButtonRow>
        }
      >
        Find us at {chamber.address} in Mio, give us a call, send us an email, or follow along on Facebook —
        we&apos;d love to hear from you.
      </EndBand>
    </>
  );
}
