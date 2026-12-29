import type { Metadata } from 'next';
import { ListPage } from '@/components/Guide';
import Listings, { GroupLinks } from '@/components/Listings';
import { shopping } from '@/lib/shopping';

export const metadata: Metadata = {
  title: 'Shopping',
  description:
    'Shops in Mio, Fairview, Luzerne, Comins and Lewiston, Michigan, with addresses, phone numbers, websites and directions.',
  alternates: { canonical: '/visitors-guide/shopping' },
};

export default function Shopping() {
  return (
    <ListPage
      accent="Oscoda County"
      title="Shopping"
      intro="Where to shop in Mio, Fairview, Luzerne, Comins and Lewiston."
      photo={{ src: '/photos/guide/fairview.webp', alt: 'Downtown Fairview, Michigan, with a painted mural and Fairview Food Market' }}
      list={<Listings groups={shopping} detailed />}
    >
      <GroupLinks groups={shopping} />
    </ListPage>
  );
}
