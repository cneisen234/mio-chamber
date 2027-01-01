import type { ReactNode } from 'react';
import { ButtonRow } from './Button';
import { Marker, Wide } from './Page';
import Street from './Street';
import Title from './Title';
import { memberDirectory } from '@/lib/chamber';

const members = memberDirectory.flatMap((group) => group.members);

/** Mio's main street at dusk, with every member on a banner. `buttons`: where to go from here. */
export default function Downtown({ buttons }: { buttons: ReactNode }) {
  return (
    <section className="downtown" aria-labelledby="members-title">
      <Wide>
        <Marker>Better together</Marker>
        <Title as="h2" look="bandWithText" color="bone" id="members-title">Our members &amp; supporters</Title>
        <p className="mb-6 max-w-2xl text-lg text-bone">The businesses and organizations that help make Oscoda County go.</p>
        <ButtonRow>{buttons}</ButtonRow>
      </Wide>
      <Street members={members} />
    </section>
  );
}
