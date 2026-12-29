import type { Metadata } from 'next';
import { Button, ButtonRow, TextLink } from '@/components/Button';
import { Credit, Fact, Facts, MapPageTop, MapPart, OfficeFact, Part, StopList } from '@/components/Guide';
import { MotoLine, OrvLine } from '@/components/MapDrawing';
import { KeyLine, KeySign } from '@/components/MapIcons';
import Title from '@/components/Title';
import drawing from '@/data/maps/drawn/orv-trail.json';
import { dnrOffice } from '@/lib/offices';
import { orvArrows, orvFacts, orvFiles, orvLabels, orvMotorcycle, orvSigns, orvStops } from '@/lib/orvTrail';

export const metadata: Metadata = {
  title: 'ORV Trail & Route',
  description:
    '25 miles of ATV trail and 15 miles of ORV route in Oscoda County, Michigan, with a map, trailhead parking, and the DNR’s official map and GPS files.',
  alternates: { canonical: '/visitors-guide/orv-trail' },
};

export default function OrvTrail() {
  return (
    <>
      <MapPageTop
        tall
        accent="Oscoda County"
        title="ORV Trail & Route"
        intro="25 miles of ATV trail and 15 miles of ORV route. The DNR calls them the Mio Trail and the Mio Route, so look for those names on maps and signs."
        photo={{ src: '/photos/guide/orv-riders.webp', alt: 'Two dirt bike riders kicking up dust on a sandy trail through tall pines', position: '70% 50%' }}
      >
        <div className="mt-8">
          <Facts>
            {orvFacts.map((f) => <Fact key={f.title} {...f} />)}
            <OfficeFact office={dnrOffice} />
          </Facts>
        </div>
      </MapPageTop>

      <MapPart
        look="trail"
        title="ORV Trail & Route"
        drawing={drawing}
        stops={orvStops}
        files={orvFiles}
        labels={orvLabels}
        scale={{ text: '1/2 mile', length: 80.4, right: 570, bottom: 1132 }}
        signs={orvSigns}
        arrows={orvArrows}
        north={[1350, 330]}
      >
        <li><KeyLine><path className="map-trail" d="M2 8h30" /></KeyLine><KeySign sign="atv" />ATV trail</li>
        <li><KeyLine><OrvLine d="M2 8h30" /></KeyLine><KeySign sign="orv" />ORV route</li>
        <li><KeyLine><MotoLine d="M5 8h24.1" /></KeyLine><KeySign sign="moto" />Motorcycle trail</li>
        <li><KeyLine><MotoLine d="M5 8h24.1" plated /></KeyLine><KeySign sign="plated" />Motorcycle trail, Secretary of State license</li>
        <li><KeyLine><path className="map-cross" d="M0 8h34" /></KeyLine>Michigan Cross Country Cycle Trail</li>
        <li><KeySign sign="parking" />Trailhead parking</li>
        <li><KeySign sign="camp" />State forest campground</li>
        <li><KeySign sign="gps" />Download a trail for your GPS app</li>
      </MapPart>

      <Part id="start" title="Parking and camping" last>
        <StopList stops={orvStops} />

        <div className="mt-14 mb-6 md:mt-20">
          <Title as="h2" look="section">Connecting motorcycle trails</Title>
        </div>
        <Facts>
          {orvMotorcycle.map((m) => (
            <Fact key={m.name} as="h3" title={m.name} text={m.text}>
              {m.gps && <TextLink look="strong" href={m.gps} aria-label={`Download for GPS apps: ${m.name}`}>Download for GPS apps</TextLink>}
            </Fact>
          ))}
        </Facts>

        {/* The DNR's files stay on its own site: its policy doesn't allow copies on ours */}
        <div className="mt-12">
          <ButtonRow look="wrap">
            <Button look="outline" href="https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/_Archived/ORV/Maps-Trail/mio_trail_and_route.pdf">Official DNR map (PDF)</Button>
            <Button look="outline" href={orvFiles[0].href}>Trail for GPS apps</Button>
            <Button look="outline" href={orvFiles[1].href}>Route for GPS apps</Button>
          </ButtonRow>
        </div>
        {/* Public domain */}
        <div className="mt-10">
          <Credit>Photo: Cedar Creek Motorsport Trail, Huron-Manistee National Forests. U.S. Forest Service</Credit>
        </div>
      </Part>
    </>
  );
}
