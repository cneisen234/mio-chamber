import type { Metadata } from 'next';
import { Credit, DirectionsLink, Fact, Facts, MapPageTop, MapPart, OfficeFact, Part, StopList } from '@/components/Guide';
import { KeyLine, KeySign } from '@/components/MapIcons';
import drawing from '@/data/maps/drawn/wolf-creek.json';
import { rangerStation } from '@/lib/offices';
import { wolfCreekAccess, wolfCreekFacts, wolfCreekLabels, wolfCreekPosts, wolfCreekSigns } from '@/lib/wolfCreek';

export const metadata: Metadata = {
  title: 'Wolf Creek Trail System',
  description:
    'Loop trails along the AuSable River in Mio for walking, biking, cross-country skiing and snowshoeing, with a map of the numbered posts and where to park.',
  alternates: { canonical: '/visitors-guide/wolf-creek-trail' },
};

export default function WolfCreekTrail() {
  return (
    <>
      <MapPageTop
        tall
        accent="In the Huron-Manistee National Forests"
        title="Wolf Creek Trail System"
        intro="This semi-primitive loop system is a peaceful escape into nature within the AuSable River corridor."
        photo={{ src: '/photos/guide/ausable-sunset.webp', alt: 'Low sun over the AuSable River, seen through pines from behind a wood rail fence', position: '50% 62%' }}
      >
        <div className="mt-8">
          <Facts>
            {wolfCreekFacts.map((f) => <Fact key={f.title} {...f} />)}
            <OfficeFact office={rangerStation} />
          </Facts>
        </div>
      </MapPageTop>

      <MapPart look="local" title="Wolf Creek Trail System" drawing={drawing} stops={wolfCreekPosts} labels={wolfCreekLabels} scale={{ text: '1/4 mile', length: 181.8 }} signs={wolfCreekSigns}>
        <li><KeyLine><path className="map-trail" d="M0 8h34" /></KeyLine>Trail</li>
        <li><span className="map-number is-key" aria-hidden="true">#</span>Numbered post</li>
        <li><KeySign sign="trailhead" />Trailhead</li>
        <li><KeySign sign="parking" />Parking</li>
        <li><KeySign sign="ranger" />Ranger station</li>
        <li><KeySign sign="bridge" />Bridge</li>
        <li><KeyLine><path className="map-boards" d="M2 8h30" /><path className="map-planks" d="M2 8h30" /></KeyLine>Boardwalk</li>
        <li><KeyLine><path className="map-power" d="M0 8h34" /></KeyLine>Power line</li>
      </MapPart>

      <Part id="access" title="Access points">
        <div className="mt-6">
          <Facts>
            {wolfCreekAccess.map((a) => (
              <Fact key={a.name} as="h3" title={a.name} text={a.text}>
                <DirectionsLink name={a.name} href={a.directions} />
              </Fact>
            ))}
          </Facts>
        </div>
      </Part>

      <Part id="posts" title="Distances between posts" last>
        <StopList stops={wolfCreekPosts} />
        {/* Public domain. It shows the river, not the trail, so the credit says so. */}
        <div className="mt-10">
          <Credit>Photo: the AuSable River in the Mio Ranger District, by Maille O&rsquo;Toole, U.S. Forest Service</Credit>
        </div>
      </Part>
    </>
  );
}
