'use client';

import Image, { getImageProps } from 'next/image';
import { season, seasonPicture } from '@/lib/season';
import { MOVEMENT, SKY, TALL } from '@/lib/scenes/months';
import Scene from './Scene';

const WIDE = { width: 3080, height: 840 };
const PHONE = { width: 1224, height: 1080 };

/** What stands in front of something that moves. Placed in the picture's own units, from its middle. */
const IN_FRONT: Record<number, { src: string; x: number; y: number; width: number; height: number }> = {
  6: { src: '/photos/scenes/irises.webp', x: -250, y: 320, width: 500, height: 160 },
  10: { src: '/photos/scenes/pumpkins.webp', x: -140, y: 350, width: 280, height: 80 },
  11: { src: '/photos/scenes/buck.webp', x: -290, y: 270, width: 180, height: 170 },
};
const FLOAT_TREE = ['/photos/scenes/float-tree.webp'];

/** A month on the river: the painted picture, with what moves behind it and in front of it. */
export default function SeasonScene({ month }: { month: number }) {
  const { alt } = season(month);
  const { behind, front, still, ends } = MOVEMENT[month];
  const wide = getImageProps({ src: seasonPicture(month), alt, ...WIDE, loading: 'eager', sizes: '(min-width: 1500px) 2200px, (min-width: 1024px) 1850px, 1630px' }).props;
  const phone = getImageProps({ src: seasonPicture(month, '-phone'), alt, ...PHONE, sizes: '450px' }).props;
  const before = IN_FRONT[month];
  const time = { still, ends };

  return (
    <div className="season" key={month}>
      {behind && <Scene className="season-sky" draw={behind} tall={TALL + SKY} above={SKY} {...time} />}
      <picture>
        <source media="(max-width: 440px)" srcSet={phone.srcSet} sizes={phone.sizes} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- the alt comes with the rest, from getImageProps */}
        <img {...wide} className="season-picture" />
      </picture>
      {front && <Scene className="season-front" draw={front} tall={TALL} pictures={month === 11 ? FLOAT_TREE : undefined} {...time} />}
      {before && (
        <Image
          src={before.src}
          alt=""
          width={before.width}
          height={before.height}
          loading="eager"
          className="season-before"
          style={{
            left: `calc(50% + var(--unit) * ${before.x})`,
            top: `calc(var(--unit) * ${before.y})`,
            width: `calc(var(--unit) * ${before.width})`,
            height: `calc(var(--unit) * ${before.height})`,
          }}
        />
      )}
    </div>
  );
}
