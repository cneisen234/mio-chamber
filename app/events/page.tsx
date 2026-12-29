import type { Metadata } from 'next';
import { Button, ButtonRow } from '@/components/Button';
import ComingUp from '@/components/ComingUp';
import MonthCalendar from '@/components/MonthCalendar';
import { EndBand, PageHead, Section } from '@/components/Page';
import Title from '@/components/Title';
import { todayInMichigan } from '@/lib/dates';

export const metadata: Metadata = {
  title: 'Upcoming Events',
  description:
    'Upcoming events in Mio, Fairview, Luzerne, Comins and across Oscoda County, Michigan, from the Chamber of Commerce for Oscoda County.',
  alternates: { canonical: '/events' },
};

export const revalidate = 3600; // an hour

export default function Events() {
  const today = todayInMichigan();
  return (
    <>
      <PageHead accent="Around the county" title="Upcoming Events" marker>
        Parades, get-togethers, and good company across Oscoda County. Save the dates!
      </PageHead>

      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-3xl">
          <ComingUp drawn={today} as="h2" />
        </div>
      </section>

      <Section width="wide" paper>
        <div className="mb-8 text-center">
          <Title as="h2" look="section">Calendar of Events</Title>
        </div>
        <MonthCalendar drawn={today} />
      </Section>

      <EndBand
        marker="Want to help?"
        title="Our events run on volunteers"
        buttons={
          <ButtonRow>
            <Button look="green" href="/volunteer">Volunteer with us</Button>
            <Button look="cream" href="/membership">Sponsor as a member</Button>
          </ButtonRow>
        }
      />
    </>
  );
}
