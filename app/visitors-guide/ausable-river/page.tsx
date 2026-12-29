import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { Credit, MapPageTop, MapPart, Part, StopList } from '@/components/Guide';
import { KeyLine, KeySign } from '@/components/MapIcons';
import drawing from '@/data/maps/drawn/ausable-river.json';
import { ausableFishing, ausableMapLabels, ausableStops } from '@/lib/ausable';

export const metadata: Metadata = {
  title: 'AuSable River Map',
  description:
    'A map of the AuSable River from Mio to the 4001 Bridge, with canoe access, boat ramps, campgrounds, fishing, picnic areas and scenic overlooks.',
  alternates: { canonical: '/visitors-guide/ausable-river' },
};

export default function AuSableRiver() {
  return (
    <>
      <MapPageTop
        accent="A National Scenic River"
        title="AuSable River"
        intro="Where to launch, camp, fish or take in the view, from Mio to the 4001 Bridge. This stretch runs through the Huron-Manistee National Forests, in the Mio Ranger District."
        photo={{ src: '/photos/guide/ausable-canoe.webp', alt: 'Two people in a canoe on the AuSable River, framed by green trees' }}
      />

      <MapPart look="river" title="AuSable River" drawing={drawing} stops={ausableStops} signs={ausableFishing} labels={ausableMapLabels} scale={{ text: '1 mile', length: 94.1 }}>
        <li><KeySign sign="fishing" />More fishing access</li>
        <li><KeySign sign="ranger" />Mio Ranger Station</li>
        <li><KeyLine><path className="map-trail" d="M0 8h34" /></KeyLine>Non-motorized trails</li>
      </MapPart>

      <Part id="stops" title="Stops along the river" last>
        <StopList stops={ausableStops} />
        <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <Button look="outline" href="https://cdn.recreation.gov/public/2024/01/29/18/02/10214374_bf92f4cf-804b-41c4-bf00-abda0b2be434.pdf">
            Official Forest Service map (PDF)
          </Button>
          <Credit>Stop information and photo: U.S. Forest Service</Credit>
        </div>
      </Part>
    </>
  );
}
