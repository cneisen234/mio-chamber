import type { Metadata } from 'next';
import { ListPage } from '@/components/Guide';
import HatchChart from '@/components/HatchChart';
import { hatchGroups } from '@/lib/hatches';

export const metadata: Metadata = {
  title: 'Super Hatches',
  description:
    'A hatch chart for Michigan trout streams: when the mayflies, caddis and stoneflies hatch from April to September, and the size of each.',
  alternates: { canonical: '/visitors-guide/super-hatches' },
};

export default function SuperHatches() {
  return (
    <ListPage
      accent="For Michigan trout streams"
      title="Super Hatches"
      intro="When the mayflies, caddis and stoneflies hatch, and what size they are."
      photo={{ src: '/photos/guide/ausable-fall.webp', alt: 'The AuSable River in the fall, with red and orange leaves on the bank' }}
      list={hatchGroups.map((group) => <HatchChart key={group.heading} group={group} />)}
    />
  );
}
