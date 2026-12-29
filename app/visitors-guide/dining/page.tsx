import type { Metadata } from 'next';
import { ListPage } from '@/components/Guide';
import Listings, { GroupLinks } from '@/components/Listings';
import { dining } from '@/lib/dining';

export const metadata: Metadata = {
  title: 'Dining Out',
  description:
    'Where to eat in Mio, Luzerne, McKinley, Curran and Lewiston, Michigan, with addresses, phone numbers, websites and directions.',
  alternates: { canonical: '/visitors-guide/dining' },
};

export default function Dining() {
  return (
    <ListPage
      accent="Oscoda County"
      title="Dining Out"
      intro="Where to eat in Mio, Luzerne, McKinley, Curran and Lewiston."
      photo={{ src: '/photos/grazing-table.webp', alt: 'A long grazing table of meats, cheeses, crackers and vegetables' }}
      list={<Listings groups={dining} detailed />}
    >
      <GroupLinks groups={dining} />
    </ListPage>
  );
}
