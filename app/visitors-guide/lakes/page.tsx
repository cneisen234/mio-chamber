import type { Metadata } from 'next';
import { ListPage } from '@/components/Guide';
import LakeList from '@/components/LakeList';

export const metadata: Metadata = {
  title: 'Oscoda County Lakes',
  description:
    'Where to swim, camp, fish and launch a boat on the lakes of Oscoda County, Michigan, with directions to each access.',
  alternates: { canonical: '/visitors-guide/lakes' },
};

export default function Lakes() {
  return (
    <ListPage
      accent="Fishing, swimming and boating"
      title="Oscoda County Lakes"
      intro="Oscoda County is home to many lakes. Take time during your visit to see them."
      photo={{ src: '/photos/guide/mio-pond.webp', alt: 'Mio Pond under a blue sky, seen from above the trees' }}
      list={<LakeList />}
    />
  );
}
