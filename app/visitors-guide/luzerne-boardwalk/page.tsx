import type { Metadata } from 'next';
import { TextLink } from '@/components/Button';
import { Credit, Fact, Facts, MapPageTop, MapPart, Part, StopList } from '@/components/Guide';
import { KeyLine, KeySign } from '@/components/MapIcons';
import drawing from '@/data/maps/drawn/luzerne-boardwalk.json';
import { boardwalkArrows, boardwalkDrive, boardwalkFacts, boardwalkLabels, boardwalkSigns } from '@/lib/boardwalk';
import { callHref } from '@/lib/links';
import { rangerStation } from '@/lib/offices';

export const metadata: Metadata = {
  title: 'Luzerne Boardwalk',
  description:
    'A half-mile boardwalk through an old growth cedar swamp along the East Branch of Big Creek, just south of Luzerne, with a map and directions.',
  alternates: { canonical: '/visitors-guide/luzerne-boardwalk' },
};

export default function LuzerneBoardwalk() {
  return (
    <>
      <MapPageTop
        tall
        accent="Just south of the village of Luzerne"
        title="Luzerne Boardwalk"
        intro="The boardwalk winds through an old growth cedar swamp along the bottomlands of the East Branch of Big Creek, with towering cedars overhead and water underneath."
        photo={{ src: '/photos/guide/luzerne-boardwalk.webp', alt: 'People walking along the Luzerne Boardwalk, with trees close on both sides', position: '50% 60%' }}
      >
        <div className="mt-8">
          <Facts>
            {boardwalkFacts.map((f) => <Fact key={f.title} {...f} />)}
          </Facts>
        </div>
      </MapPageTop>

      <MapPart
        look="local"
        title="Luzerne Boardwalk"
        drawing={drawing}
        stops={boardwalkDrive}
        labels={boardwalkLabels}
        scale={{ text: '1/4 mile', length: 127.2 }}
        signs={boardwalkSigns}
        arrows={boardwalkArrows}
      >
        <li><KeyLine><path className="map-route" d="M2 8h30" /></KeyLine>The drive from Luzerne</li>
        <li><KeyLine><path className="map-trail" d="M0 8h34" /></KeyLine>Shore-to-Shore Trail</li>
        <li><KeySign sign="light" />Traffic light</li>
        <li><KeySign sign="parking" />Parking area</li>
        <li><KeySign sign="bridge" />Bridge</li>
      </MapPart>

      <Part id="directions" title="Getting there">
        <StopList stops={boardwalkDrive} />
      </Part>

      <Part id="wildlife" title="Wildlife" last>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ash">
          A tornado crossed this area in 1997 and uprooted some large white pine and cedar trees. These dead snags and
          downed timber attract woodpeckers and chickadees and provide cover for a variety of wildlife, including bears
          and bobcats.
        </p>
        <p className="mt-10 text-lg text-ash">
          Questions? Call the U.S. Forest Service, Mio District Ranger Station:{' '}
          <TextLink look="call" href={callHref(rangerStation.phone)}>{rangerStation.phone}</TextLink>
        </p>
        {/* Free to reuse for non-commercial use, as long as this credit and the license link stay */}
        <div className="mt-10">
          <Credit>
            Photo:{' '}
            <TextLink look="underlined" href="https://www.flickr.com/photos/52998628@N00/3717032990">&ldquo;On the Luzerne Boardwalk&rdquo; by orangeandbrown</TextLink>,{' '}
            <TextLink look="underlined" href="https://creativecommons.org/licenses/by-nc-sa/2.0/">CC BY-NC-SA 2.0</TextLink>, cropped
          </Credit>
        </div>
      </Part>
    </>
  );
}
