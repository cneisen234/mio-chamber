'use client';

import Image from 'next/image';
import { FESTIVAL, festival } from '@/lib/scenes/festival';
import MotionButton from './MotionButton';
import Scene from './Scene';

/** Volunteers setting up a festival, over and over. */
export default function Festival() {
  return (
    <div className="festival" role="group" aria-label="Volunteers setting up a festival">
      <Image src="/photos/scenes/grove.webp" alt="" width={1200} height={260} sizes="1250px" className="festival-trees" />
      <Scene className="absolute inset-0 size-full" draw={festival} {...FESTIVAL} />
      <MotionButton />
    </div>
  );
}
