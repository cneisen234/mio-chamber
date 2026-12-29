import type { Metadata } from 'next';
import { Button, ButtonRow } from '@/components/Button';
import { Credit, Fact, Facts, MapPageTop, MapPart, OfficeFact, Part, StopList } from '@/components/Guide';
import { KeyLine, KeySign } from '@/components/MapIcons';
import drawing from '@/data/maps/drawn/bull-gap.json';
import { bullGapFacts, bullGapFiles, bullGapLabels, bullGapParking, bullGapSigns } from '@/lib/bullGap';
import { rangerStation } from '@/lib/offices';

export const metadata: Metadata = {
  title: 'Bull Gap Trail',
  description:
    '100 miles of ORV trail in Oscoda and Ogemaw counties, with a map, trailhead parking and directions, and the DNR’s official map and GPS file.',
  alternates: { canonical: '/visitors-guide/bull-gap-trail' },
};

export default function BullGapTrail() {
  return (
    <>
      <MapPageTop
        tall
        accent="Oscoda and Ogemaw counties"
        title="Bull Gap Trail"
        intro="100 miles of ORV trail. The DNR now calls it the Mack Lake Motorized Trail, so you may see that name on maps and signs."
        photo={{ src: '/photos/guide/mack-lake.webp', alt: 'A gravel drive curving through tall pines toward the water at Mack Lake Campground', position: '32% 50%' }}
      >
        <div className="mt-8">
          <Facts>
            {bullGapFacts.map((f) => <Fact key={f.title} {...f} />)}
            <OfficeFact office={rangerStation} />
          </Facts>
        </div>
      </MapPageTop>

      <MapPart
        look="trail"
        title="Bull Gap Trail"
        drawing={drawing}
        stops={bullGapParking}
        files={bullGapFiles}
        labels={bullGapLabels}
        scale={{ text: '2 miles', length: 154.2, right: 590 }}
        signs={bullGapSigns}
        north={[1340, 74]}
      >
        <li><KeyLine><path className="map-trail" d="M2 8h30" /></KeyLine>Bull Gap Trail</li>
        <li><KeyLine><path className="map-joins" d="M0 8h34" /></KeyLine>Connecting trails</li>
        <li><KeySign sign="atv" />ATV trail</li>
        <li><KeySign sign="parking" />Trailhead parking</li>
        <li><KeySign sign="gps" />Download a trail for your GPS app</li>
      </MapPart>

      <Part id="parking" title="Trailhead parking" last>
        <StopList stops={bullGapParking} />
        {/* The DNR's files stay on its own site: its policy doesn't allow copies on ours */}
        <div className="mt-12">
          <ButtonRow>
            <Button look="outline" href="https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/_Archived/ORV/Maps-Trail/mack_lake_motorized_trail.pdf">Official DNR map (PDF)</Button>
            <Button look="outline" href={bullGapFiles[0].href}>Download for GPS apps</Button>
          </ButtonRow>
        </div>
        {/* Public domain */}
        <div className="mt-10">
          <Credit>Photo: Mack Lake Campground, on the trail system. U.S. Forest Service</Credit>
        </div>
      </Part>
    </>
  );
}
