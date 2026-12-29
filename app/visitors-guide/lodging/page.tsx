import type { Metadata } from 'next';
import { Credit, ListPage } from '@/components/Guide';
import Listings, { GroupLinks } from '@/components/Listings';
import { lodging } from '@/lib/lodging';

export const metadata: Metadata = {
  title: 'Lodging & Campgrounds',
  description:
    'Hotels and motels, cabin rentals and campgrounds in Mio, Luzerne and Lewiston, Michigan, with addresses, phone numbers and directions.',
  alternates: { canonical: '/visitors-guide/lodging' },
};

export default function Lodging() {
  return (
    <ListPage
      accent="Oscoda County"
      title="Lodging & Campgrounds"
      long
      intro="Where to stay in Mio, Luzerne and Lewiston."
      photo={{ src: '/photos/guide/river-dune-campground.webp', alt: 'Tents behind a split-rail fence at a campground, with pines and tall grass around them' }}
      list={
        <>
          <Listings groups={lodging} detailed />
          {/* Public domain. This campground isn't on the list, so the credit names it. */}
          <div className="mt-12">
            <Credit>Photo: River Dune Campground, Huron-Manistee National Forests. U.S. Forest Service</Credit>
          </div>
        </>
      }
    >
      <GroupLinks groups={lodging} />
    </ListPage>
  );
}
